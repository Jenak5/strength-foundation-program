import {
  blankDayLog,
  blankState,
  chicagoNow,
  clampScore,
  currentStreak,
  dayProgress,
  emptyExerciseLog,
  encouragement,
  esc,
  findExercise,
  formatPretty,
  formatShort,
  formatWeekRange,
  isExerciseDone,
  isoDate,
  loadPoints,
  mergeState,
  migrateLegacy,
  nowIso,
  parseISO,
  planForDate,
  RETEST_COPY,
  sameContent,
  sanitizeState,
  sessionDoneCount,
  shiftWithinBounds,
  weekBounds,
  weekDates,
  weekKey,
  weekdayShort,
  CHART_LIFTS,
  checkinPoints,
  recentWeeks,
} from '/lib/model.js';

const LOCAL_KEY = 'sfp-state-v2';
const MIGRATED_FLAG = 'sfp-migrated-local-v1';
const WORDS = ['', 'Rough', 'Low', 'Okay', 'Good', 'Strong'];
const SETUP = 'Cloud sync uses a private Vercel Blob store. In the Vercel project, Storage → Create → Blob, name it jena-training-log, access Private, connect it to strength-foundation-program, then redeploy. Upstash Redis (UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN) works in place of Blob.';

const today = () => chicagoNow().date;
const UI = {
  view: 'today',
  week: weekKey(today()),
  date: isoDate(today()),
  open: new Set(),
  installEvent: null,
};

let state = boot();
let revision = null;
let syncStatus = 'local';
let pushTimer = 0;
let pushing = false;
let pushQueued = false;

function boot() {
  try { localStorage.removeItem('sfp-passcode'); } catch { /* already gone */ }
  let next = null;
  try { next = sanitizeState(JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null')); } catch { next = null; }
  if (!next) next = blankState();
  if (!localStorage.getItem(MIGRATED_FLAG)) {
    const legacy = {};
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || key.startsWith('sfp-')) continue;
      if (key === 'program-v1' || key.startsWith('log:') || key.startsWith('sess-note:') || key.startsWith('prog:')) {
        legacy[key] = localStorage.getItem(key);
      }
    }
    next = Object.keys(legacy).length ? migrateLegacy(next, legacy) : next;
    if (!Object.keys(legacy).length) next.migratedFrom = next.migratedFrom || 'none';
    localStorage.setItem(MIGRATED_FLAG, '1');
    localStorage.setItem(LOCAL_KEY, JSON.stringify(next));
  }
  return next;
}

function saveLocal() {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
}

function isAppTyping() {
  const el = document.activeElement;
  const app = document.getElementById('app');
  return !!el && !!app?.contains(el) && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA');
}

function hello() {
  const hour = chicagoNow().hour;
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

function syncLabel() {
  if (syncStatus === 'synced') return 'Synced';
  if (syncStatus === 'syncing') return 'Syncing';
  if (syncStatus === 'offline') return 'Saved here';
  return 'On this phone';
}

function updateChip() {
  const chip = document.querySelector('[data-sync]');
  if (!chip) return;
  chip.textContent = syncLabel();
  chip.dataset.state = syncStatus;
}

function schedulePush() {
  clearTimeout(pushTimer);
  pushTimer = setTimeout(() => { push(); }, 700);
}

function touch(rerender) {
  state.updatedAt = nowIso();
  saveLocal();
  schedulePush();
  if (rerender) render();
  else updateChip();
}

async function pull(options = {}) {
  if (!options.force && isAppTyping()) return;
  syncStatus = 'syncing';
  updateChip();
  try {
    const res = await fetch('/api/state');
    if (res.status === 503) { syncStatus = 'unconfigured'; render(); return; }
    if (!res.ok) { syncStatus = 'offline'; updateChip(); return; }
    const body = await res.json();
    revision = body.revision || null;
    if (!body.state) {
      await push();
      return;
    }
    const merged = mergeState(state, body.state);
    if (!sameContent(merged, body.state)) {
      merged.updatedAt = nowIso();
      state = merged;
      saveLocal();
      await push();
      return;
    }
    state = merged;
    saveLocal();
    syncStatus = 'synced';
    render();
  } catch {
    syncStatus = 'offline';
    updateChip();
  }
}

async function push(attempt = 0) {
  if (pushing) {
    pushQueued = true;
    return;
  }
  pushing = true;
  syncStatus = 'syncing';
  updateChip();
  try {
    const res = await fetch('/api/state', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ baseRevision: revision, state }),
    });
    const body = await res.json().catch(() => ({}));
    if (res.status === 409 && attempt < 2) {
      pushing = false;
      state = mergeState(state, body.state);
      revision = body.revision || null;
      state.updatedAt = nowIso();
      saveLocal();
      await push(attempt + 1);
      return;
    }
    if (res.status === 503) { syncStatus = 'unconfigured'; render(); return; }
    if (!res.ok) { syncStatus = 'offline'; updateChip(); return; }
    revision = body.revision || revision;
    if (body.state) state = mergeState(state, body.state);
    saveLocal();
    syncStatus = 'synced';
    render();
  } catch {
    syncStatus = 'offline';
    updateChip();
  } finally {
    pushing = false;
    if (pushQueued) {
      pushQueued = false;
      await push();
    }
  }
}

function currentWeek() {
  return weekKey(today());
}

function selectedDate() {
  const days = weekDates(UI.week);
  if (!days.includes(UI.date)) {
    UI.date = days.includes(isoDate(today())) ? isoDate(today()) : days[0];
  }
  return UI.date;
}

function ensureDay(iso) {
  if (!state.logs[iso]) state.logs[iso] = blankDayLog(iso);
  state.logs[iso].exercises = state.logs[iso].exercises || {};
  return state.logs[iso];
}

function ensureExercise(iso, ex) {
  const day = ensureDay(iso);
  if (!day.exercises[ex.id]) day.exercises[ex.id] = emptyExerciseLog(ex);
  const entry = day.exercises[ex.id];
  if (ex.log === 'intervals') {
    entry.intervals = entry.intervals || [];
    while (entry.intervals.length < (ex.intervals || 4)) entry.intervals.push({ done: false, hr: '' });
    if (entry.intervals.length > (ex.intervals || 4)) entry.intervals = entry.intervals.slice(0, ex.intervals || 4);
  } else if (ex.log !== 'flow') {
    entry.sets = entry.sets || [];
    const count = ex.sets || entry.sets.length || 3;
    while (entry.sets.length < count) entry.sets.push({ reps: '', lb: '', sec: '' });
  }
  return entry;
}

function render() {
  if (isAppTyping()) {
    updateChip();
    return;
  }
  const root = document.getElementById('app');
  const view = UI.view === 'week' ? renderWeek() : UI.view === 'progress' ? renderProgress() : renderToday();
  root.innerHTML = view;
  document.querySelectorAll('#nav button').forEach((button) => {
    button.classList.toggle('on', button.dataset.nav === UI.view);
    button.setAttribute('aria-current', button.dataset.nav === UI.view ? 'page' : 'false');
  });
  updateChip();
}

function weekSwitcher() {
  const bounds = weekBounds(state, today());
  const here = UI.week === bounds.current;
  return `
    <div class="weekline">
      <button class="arrow" type="button" data-action="week" data-delta="-1" ${UI.week <= bounds.earliest ? 'disabled' : ''} aria-label="Previous week">‹</button>
      <div>
        <strong>${esc(formatWeekRange(UI.week))}</strong>
        ${here ? '<div class="now">This week</div>' : '<button class="text-btn" type="button" data-action="this-week">Today</button>'}
      </div>
      <button class="arrow" type="button" data-action="week" data-delta="1" ${UI.week >= bounds.latest ? 'disabled' : ''} aria-label="Next week">›</button>
    </div>`;
}

function goToday() {
  const date = today();
  UI.week = weekKey(date);
  UI.date = isoDate(date);
  UI.view = 'today';
}

function dayStrip() {
  const days = weekDates(UI.week);
  const selected = selectedDate();
  return `<div class="days">${days.map((iso) => {
    const plan = planForDate(iso);
    const progress = dayProgress(state, iso);
    const met = !plan.rest && progress.sessionDone;
    return `
      <button type="button" data-action="pick-day" data-date="${iso}" class="${iso === selected ? 'on' : ''} ${met ? 'met' : ''}">
        ${esc(weekdayShort(iso))}<small>${iso.slice(-2)}</small>
      </button>`;
  }).join('')}</div>`;
}

function renderToday() {
  const iso = selectedDate();
  const plan = planForDate(iso);
  return `
    <header>
      <div class="top-row">
        <div>
          <p class="eyebrow">For Jena</p>
          <h1>${esc(plan.title)}</h1>
        </div>
        <button class="sync" type="button" data-sync data-action="sync">${esc(syncLabel())}</button>
      </div>
      <p class="encourage">${esc(hello())}. ${esc(formatPretty(iso))}${plan.phaseLabel ? ` · ${esc(plan.phaseLabel)}` : ''}</p>
      ${weekSwitcher()}
      ${dayStrip()}
    </header>
    ${renderDay(iso)}
  `;
}

function renderDay(iso) {
  const plan = planForDate(iso);
  const log = state.logs[iso] || blankDayLog(iso);
  const count = sessionDoneCount(plan, log);
  const banner = !plan.rest && count.total && count.done === count.total
    ? `<div class="banner"><strong>That’s the session.</strong> ${count.total} moves logged. You can leave it here.</div>`
    : '';
  return `
    ${banner}
    <section class="card">
      <p class="kicker">${esc(plan.weekday)}${plan.phaseLabel ? ` · ${esc(plan.phaseLabel)}` : ''}</p>
      <h2>${esc(plan.title)}</h2>
      ${plan.subtitle ? `<p class="dose">${esc(plan.subtitle)}</p>` : ''}
      ${plan.minutes ? `<p class="equip">${esc(plan.minutes)}</p>` : ''}
      ${plan.roundLabel ? `<p class="dose">${esc(plan.roundLabel)}</p>` : ''}
      ${plan.effort && plan.effort !== plan.restCopy && plan.effort !== plan.roundLabel ? `<p class="cue">${esc(plan.effort)}</p>` : ''}
      ${plan.rest ? `<p class="cue">${esc(plan.restCopy)}</p>` : ''}
      ${plan.retest ? `<p class="cue">${esc(RETEST_COPY)}</p>` : ''}
    </section>
    ${plan.sections.map((section) => `
      <div class="section-head"><p class="kicker">${esc(section.title)}</p></div>
      ${section.exercises.map((ex) => renderExercise(iso, ex)).join('')}
    `).join('')}
    ${plan.limits?.length ? `
      <section class="card limits">
        <p class="kicker">Limits for today</p>
        ${plan.limits.map((line) => `<p>${esc(line)}</p>`).join('')}
      </section>` : ''}
    ${renderNotes(iso)}
  `;
}

function renderExercise(iso, ex) {
  const entry = state.logs[iso]?.exercises?.[ex.id];
  const done = isExerciseDone(ex, entry);
  if (ex.log === 'intervals') return renderIntervals(iso, ex, entry, done);
  if (ex.log === 'flow') return renderFlow(iso, ex, entry, done);
  const open = UI.open.has(ex.id) || !!(entry && ((entry.sets || []).some((set) => set.reps || set.lb || set.sec) || entry.note));
  return `
    <article class="card ${done ? 'done' : ''}">
      <div class="card-top">
        <div>
          <h3>${esc(ex.name)}</h3>
          <div class="dose">${esc(ex.dose || '')}</div>
        </div>
      </div>
      ${ex.cue ? `<p class="cue">${esc(ex.cue)}</p>` : ''}
      <button class="primary ${done ? 'done' : ''}" type="button" data-action="toggle-done" data-ex="${esc(ex.id)}">${done ? 'Done · tap to undo' : 'Mark done'}</button>
      ${open ? `<div style="margin-top:12px">${renderSets(ex, entry)}</div>` : `<button class="ghost" type="button" data-action="open-sets" data-ex="${esc(ex.id)}">Log this move</button>`}
    </article>
  `;
}

function renderSets(ex, entry) {
  const sets = (entry?.sets || emptyExerciseLog(ex).sets);
  const carry = ex.log === 'carry' || ex.log === 'hold';
  const repsOnly = ex.log === 'reps';
  return `
    ${sets.map((set, index) => `
      <div class="set ${repsOnly || carry ? 'one' : ''}">
        <span>${ex.sets && !String(ex.dose).includes('round') ? `Set ${index + 1}` : `Round ${index + 1}`}</span>
        ${carry
          ? `<label class="field">Sec<input inputmode="numeric" autocomplete="off" data-ex="${esc(ex.id)}" data-set-index="${index}" data-set-field="sec" value="${esc(set.sec || '')}"></label>`
          : `<label class="field">Reps<input inputmode="text" autocomplete="off" data-ex="${esc(ex.id)}" data-set-index="${index}" data-set-field="reps" value="${esc(set.reps || '')}"></label>`}
        ${repsOnly || carry ? '' : `<label class="field">lb<input inputmode="decimal" autocomplete="off" data-ex="${esc(ex.id)}" data-set-index="${index}" data-set-field="lb" value="${esc(set.lb || '')}"></label>`}
      </div>
    `).join('')}
    <label class="field">Note
      <textarea data-ex-note="${esc(ex.id)}" placeholder="Optional">${esc(entry?.note || '')}</textarea>
    </label>
  `;
}

function renderIntervals(iso, ex, entry, done) {
  const rows = entry?.intervals || emptyExerciseLog(ex).intervals;
  return `
    <article class="card ${done ? 'done' : ''}">
      <p class="kicker">${esc(ex.dose)}</p>
      <h3>${esc(ex.name)}</h3>
      <p class="cue">${esc(ex.cue)}</p>
      ${rows.map((row, index) => `
        ${index ? `<div class="rest">${esc(String(ex.easyMin || 3))} min easy</div>` : ''}
        <div class="interval">
          <button type="button" data-action="interval" data-ex="${esc(ex.id)}" data-index="${index}" class="${row.done ? 'on' : ''}" aria-pressed="${row.done ? 'true' : 'false'}">
            <strong>Round ${index + 1}</strong>
            <em>${row.done ? 'Hard effort done' : `${ex.hardMin || 4} min hard`}</em>
          </button>
          <label class="field">HR
            <input inputmode="numeric" autocomplete="off" data-hr="${esc(ex.id)}" data-index="${index}" value="${esc(row.hr || '')}" placeholder="bpm">
          </label>
        </div>
      `).join('')}
      <label class="field" style="margin-top:12px">Note
        <textarea data-ex-note="${esc(ex.id)}" placeholder="How the hard minutes felt.">${esc(entry?.note || '')}</textarea>
      </label>
    </article>
  `;
}

function renderFlow(iso, ex, entry, done) {
  return `
    <article class="card ${done ? 'done' : ''}">
      <div class="card-top">
        <div>
          <h3>${esc(ex.name)}</h3>
          <div class="dose">${esc(ex.dose || '')}</div>
        </div>
      </div>
      ${ex.cue ? `<p class="cue">${esc(ex.cue)}</p>` : ''}
      <button class="primary ${done ? 'done' : ''}" type="button" data-action="toggle-done" data-ex="${esc(ex.id)}">${done ? 'Done · tap to undo' : 'Mark done'}</button>
    </article>
  `;
}

function renderNotes(iso) {
  const note = state.logs[iso]?.notes || '';
  return `
    <label class="field" style="margin:6px 0 18px">Notes
      <textarea data-session-note="${esc(iso)}" placeholder="Optional. Energy, sleep, anything that was off.">${esc(note)}</textarea>
    </label>
  `;
}

function renderWeek() {
  const streak = currentStreak(state, today());
  const days = weekDates(UI.week);
  return `
    <header class="top-row">
      <div>
        <p class="eyebrow">This week’s shape</p>
        <h1>Week</h1>
      </div>
      <button class="sync" type="button" data-sync data-action="sync">${esc(syncLabel())}</button>
    </header>
    ${weekSwitcher()}
    <p class="pieces">${streak ? `${streak} week${streak === 1 ? '' : 's'} in a row.` : 'Monday to Friday are the training days. Saturday and Sunday have no planned workout.'}</p>
    <div class="rows">
      ${days.map((iso) => {
        const plan = planForDate(iso);
        const progress = dayProgress(state, iso);
        const met = !plan.rest && progress.sessionDone;
        return `
          <button class="row ${met ? 'met' : ''}" type="button" data-action="open-day" data-date="${iso}">
            <span><b>${esc(plan.weekday)} · ${esc(plan.title)}</b><span>${esc(formatShort(iso))}${plan.phaseLabel ? ` · ${esc(plan.phaseLabel)}` : ''}${plan.roundLabel ? ` · ${esc(plan.roundLabel)}` : ''}</span></span>
            <span class="pill">${plan.rest ? 'Rest' : met ? 'In' : 'Open'}</span>
          </button>`;
      }).join('')}
    </div>
    ${renderCheckin()}
  `;
}

function renderCheckin() {
  const row = state.checkins[UI.week] || {};
  const scale = (field, label) => {
    const value = clampScore(row[field]);
    return `
      <div class="check">
        <div class="check-top"><b>${label}</b><span class="word">${value ? WORDS[value] : ''}</span></div>
        <div class="scores">
          ${[1, 2, 3, 4, 5].map((n) => `
            <button type="button" data-action="score" data-field="${field}" data-value="${n}" class="${value === n ? 'on' : ''}" aria-label="${label} ${n} ${WORDS[n]}" aria-pressed="${value === n ? 'true' : 'false'}">${n}</button>
          `).join('')}
        </div>
      </div>
    `;
  };
  return `
    <section style="margin-top:22px">
      <p class="eyebrow">Check-in</p>
      <h2>How’s the week?</h2>
      <p class="cue">One tap each. There is no wrong number.</p>
      ${scale('energy', 'Energy')}
      ${scale('sleep', 'Sleep')}
      ${scale('motivation', 'Motivation')}
      <label class="field">A line about the week
        <textarea data-checkin-note placeholder="Optional">${esc(row.note || '')}</textarea>
      </label>
    </section>
  `;
}

function renderProgress() {
  const todayIso = isoDate(today());
  const plan = planForDate(todayIso);
  const streak = currentStreak(state, today());
  const weeks = recentWeeks(today(), 8);
  const checks = checkinPoints(state, weeks);
  const lifts = CHART_LIFTS.map((lift) => ({ ...lift, points: loadPoints(state, lift.id) })).filter((lift) => lift.points.length);
  return `
    <header class="top-row">
      <div>
        <p class="eyebrow">Keep going</p>
        <h1>Progress</h1>
      </div>
      <button class="sync" type="button" data-sync data-action="sync">${esc(syncLabel())}</button>
    </header>
    <section class="hero">
      <p class="streak">${streak}</p>
      <p>${streak === 1 ? 'week in a row' : 'weeks in a row'}</p>
      <p class="cue">${plan.phaseLabel ? `${esc(plan.phaseLabel)}. ` : ''}A week counts when two training sessions are logged.</p>
    </section>
    <section class="card chart-card">
      <p class="kicker">Energy, sleep, motivation</p>
      ${checks.some((row) => row.energy || row.sleep || row.motivation) ? lineChart(checks) : '<p class="empty">Check in for a week or two and this line will start to mean something.</p>'}
    </section>
    <section class="card chart-card">
      <p class="kicker">Loads</p>
      ${lifts.length ? lifts.map((lift) => `<p style="margin:10px 0 4px;font-weight:700">${esc(lift.name)}</p>${barChart(lift.points.map((point) => ({ label: formatShort(point.date), miles: point.lb })), 'lb')}`).join('') : '<p class="empty">Add a weight on goblet squats, RDLs, rows, or deadlifts. The last few sessions chart here.</p>'}
    </section>
    ${renderArchive()}
    ${renderAbout()}
  `;
}

function lineChart(points) {
  const width = 320;
  const height = 150;
  const left = 22;
  const right = 8;
  const top = 10;
  const bottom = 22;
  const innerW = width - left - right;
  const innerH = height - top - bottom;
  const x = (i) => left + (points.length === 1 ? innerW / 2 : (innerW * i) / (points.length - 1));
  const y = (v) => top + ((5 - v) / 4) * innerH;
  const colors = { energy: '#9a4e24', sleep: '#1f4d3a', motivation: '#2f5f86' };
  let grid = '';
  for (let tick = 1; tick <= 5; tick += 1) {
    grid += `<line x1="${left}" y1="${y(tick)}" x2="${width - right}" y2="${y(tick)}" stroke="#eadfcd" stroke-width="1"/>`;
  }
  let paths = '';
  for (const key of ['sleep', 'energy', 'motivation']) {
    let d = '';
    let drawing = false;
    points.forEach((point, index) => {
      if (point[key] == null) { drawing = false; return; }
      d += `${drawing ? 'L' : 'M'}${x(index).toFixed(1)} ${y(point[key]).toFixed(1)} `;
      drawing = true;
    });
    paths += `<path d="${d}" fill="none" stroke="${colors[key]}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    points.forEach((point, index) => {
      if (point[key] == null) return;
      paths += `<circle cx="${x(index).toFixed(1)}" cy="${y(point[key]).toFixed(1)}" r="3.2" fill="${colors[key]}"/>`;
    });
  }
  const labels = `<text x="${x(0)}" y="${height - 4}" font-size="11" fill="#8a8174">${esc(formatShort(points[0].week))}</text>
    <text x="${x(points.length - 1)}" y="${height - 4}" font-size="11" fill="#8a8174" text-anchor="end">${esc(formatShort(points[points.length - 1].week))}</text>`;
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Check-in chart">${grid}${paths}${labels}</svg>`;
}

function barChart(rows, unit = 'lb') {
  const max = Math.max(...rows.map((row) => Number(row.miles) || 0), 0.1);
  return `<div>${rows.map((row) => {
    const value = Number(row.miles) || 0;
    const width = Math.max(6, Math.round((value / max) * 100));
    return `<div class="crow"><span>${esc(row.label)}</span><span style="flex:1;height:12px;margin:0 8px;background:#f4efe6;border-radius:999px;overflow:hidden"><span style="display:block;height:100%;width:${width}%;background:#1f4d3a;border-radius:999px"></span></span><span>${esc(String(value))} ${unit}</span></div>`;
  }).join('')}</div>`;
}

function renderArchive() {
  const archive = state.archive;
  const previous = archive?.previousLogs ? Object.keys(archive.previousLogs).length : 0;
  const sessions = archive?.sessions || [];
  if (!previous && !sessions.length) return '';
  return `
    <details class="archive card">
      <summary>Earlier program · kept on this log</summary>
      <p class="cue">The earlier weekly log is stored here. Current sessions stay on this training plan.</p>
    </details>
  `;
}

function renderAbout() {
  const installed = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  const syncCopy = syncStatus === 'synced'
    ? 'Saved in your private cloud and on this phone. It follows you without a passcode.'
    : syncStatus === 'unconfigured'
      ? SETUP
      : syncStatus === 'offline'
        ? 'Saved on this phone. Sync will try again when you are online.'
        : 'Saved on this phone. Sync starts as soon as the cloud is reachable.';
  return `
    <section class="card">
      <p class="kicker">The week</p>
      <p><b>Mon</b> — Strength A: squat, hinge, push, pull, carry, core</p>
      <p style="margin-top:8px"><b>Tue</b> — Cardio: Norwegian 4x4 outdoors + short core</p>
      <p style="margin-top:8px"><b>Wed</b> — Strength B: lunge, single leg, pull, press, anti-rotation, carry</p>
      <p style="margin-top:8px"><b>Thu</b> — Mobility + Balance: Hip Flow + balance work</p>
      <p style="margin-top:8px"><b>Fri</b> — Strength C: step-up, hinge, push, pull, carry, core</p>
      <p style="margin-top:8px"><b>Sat</b> — no planned workout.</p>
      <p style="margin-top:8px"><b>Sun</b> — no workout (twins).</p>
    </section>
    <section class="card">
      <p class="kicker">On your phones</p>
      <p>${esc(syncCopy)}</p>
      <div class="actions">
        ${UI.installEvent && !installed ? '<button class="primary" type="button" data-action="install">Install on this phone</button>' : '<button class="ghost" type="button" data-action="sync">Sync now</button>'}
      </div>
      <p class="fine" style="margin-top:10px">${installed ? 'This is already on your home screen.' : 'iPhone: Share, then Add to Home Screen. Android: browser menu, then Install app.'}</p>
    </section>
  `;
}

function onInput(event) {
  const target = event.target;
  const iso = selectedDate();
  if (target.dataset.sessionNote) {
    const log = ensureDay(target.dataset.sessionNote);
    log.notes = target.value;
    log.updatedAt = nowIso();
    touch(false);
    return;
  }
  if (target.dataset.setField) {
    const plan = planForDate(iso);
    const found = findExercise(plan, target.dataset.ex);
    if (!found) return;
    const entry = ensureExercise(iso, found.exercise);
    entry.sets[Number(target.dataset.setIndex)][target.dataset.setField] = target.value;
    entry.updatedAt = nowIso();
    touch(false);
    return;
  }
  if (target.dataset.exNote) {
    const plan = planForDate(iso);
    const found = findExercise(plan, target.dataset.exNote);
    if (!found) return;
    const entry = ensureExercise(iso, found.exercise);
    entry.note = target.value;
    entry.updatedAt = nowIso();
    touch(false);
    return;
  }
  if (target.dataset.hr) {
    const plan = planForDate(iso);
    const found = findExercise(plan, target.dataset.hr);
    if (!found) return;
    const entry = ensureExercise(iso, found.exercise);
    entry.intervals[Number(target.dataset.index)].hr = target.value;
    entry.updatedAt = nowIso();
    touch(false);
    return;
  }
  if (target.dataset.checkinNote !== undefined) {
    const row = state.checkins[UI.week] || { energy: null, sleep: null, motivation: null, note: '' };
    row.note = target.value;
    row.updatedAt = nowIso();
    state.checkins[UI.week] = row;
    touch(false);
  }
}

function onClick(event) {
  const button = event.target.closest('[data-action], [data-nav]');
  if (!button) return;
  const active = document.activeElement;
  if (active && active !== button && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) active.blur();
  const action = button.dataset.action || (button.dataset.nav ? 'nav' : '');
  if (action === 'nav') {
    if (button.dataset.nav === 'today') goToday();
    else UI.view = button.dataset.nav;
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (action === 'week') {
    if (button.disabled) return;
    const bounds = weekBounds(state, today());
    const next = shiftWithinBounds(UI.week, Number(button.dataset.delta), bounds);
    if (next === UI.week) return;
    UI.week = next;
    const days = weekDates(UI.week);
    if (!days.includes(UI.date)) UI.date = days.includes(isoDate(today())) ? isoDate(today()) : days[0];
    render();
    return;
  }
  if (action === 'this-week') {
    goToday();
    render();
    return;
  }
  if (action === 'pick-day' || action === 'open-day') {
    UI.date = button.dataset.date;
    UI.week = weekKey(parseISO(UI.date));
    if (action === 'open-day') UI.view = 'today';
    render();
    if (action === 'open-day') window.scrollTo(0, 0);
    return;
  }
  if (action === 'toggle-done') {
    const iso = selectedDate();
    const found = findExercise(planForDate(iso), button.dataset.ex);
    if (!found) return;
    const entry = ensureExercise(iso, found.exercise);
    entry.done = !isExerciseDone(found.exercise, entry);
    entry.updatedAt = nowIso();
    touch(true);
    return;
  }
  if (action === 'interval') {
    const iso = selectedDate();
    const found = findExercise(planForDate(iso), button.dataset.ex);
    if (!found) return;
    const entry = ensureExercise(iso, found.exercise);
    const row = entry.intervals[Number(button.dataset.index)];
    row.done = !row.done;
    entry.done = entry.intervals.every((item) => item.done);
    entry.updatedAt = nowIso();
    touch(true);
    return;
  }
  if (action === 'open-sets') {
    UI.open.add(button.dataset.ex);
    render();
    return;
  }
  if (action === 'score') {
    const row = state.checkins[UI.week] || { energy: null, sleep: null, motivation: null, note: '' };
    const value = clampScore(Number(button.dataset.value));
    row[button.dataset.field] = row[button.dataset.field] === value ? null : value;
    row.updatedAt = nowIso();
    state.checkins[UI.week] = row;
    touch(true);
    return;
  }
  if (action === 'sync') { pull({ force: true }); return; }
  if (action === 'install' && UI.installEvent) {
    UI.installEvent.prompt();
    UI.installEvent = null;
    render();
  }
}

function init() {
  document.getElementById('app').addEventListener('input', onInput);
  document.getElementById('app').addEventListener('click', onClick);
  document.getElementById('nav').addEventListener('click', onClick);
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    UI.installEvent = event;
    if (UI.view === 'progress') render();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') pull();
  });
  setInterval(() => {
    if (document.visibilityState === 'visible') pull();
  }, 30000);
  if ('serviceWorker' in navigator) {
    let hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController) {
        hadController = true;
        return;
      }
      window.location.reload();
    });
    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'sw-updated' && hadController) window.location.reload();
    });
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {});
  }
  goToday();
  render();
  pull();
}

init();
