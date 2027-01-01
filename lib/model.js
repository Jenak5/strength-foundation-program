// 75 Day Faithful training log. Pure functions shared by the browser and the API.
// Calendar days follow America/Chicago. Weeks still start on Monday so the
// week arrows and Today button keep working the way they did before.

export const PROGRAM_ID = '75-day-faithful';
export const PROGRAM_START = '2027-01-01';
export const PROGRAM_END = '2027-03-16';
export const PROGRAM_DAYS = 75;
export const STATE_VERSION = 3;

export const LEGACY_START = '2026-05-19';
const LEGACY_STAMP = '2026-07-12T12:00:00.000Z';

export const PHASES = [
  { id: 'foundation', name: 'Foundation', start: 1, end: 21, dates: 'Jan 1 to Jan 21' },
  { id: 'build', name: 'Build', start: 22, end: 42, dates: 'Jan 22 to Feb 11' },
  { id: 'reset', name: 'Reset week', start: 43, end: 49, dates: 'Feb 12 to Feb 18' },
  { id: 'strength', name: 'Strength', start: 50, end: 70, dates: 'Feb 19 to Mar 11' },
  { id: 'taper', name: 'Taper & retest', start: 71, end: 75, dates: 'Mar 12 to Mar 16' },
];

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const HIP_BACK = 'Hip and low back: squats, RDLs, split squats and hip airplanes only in a pain-free range. Shorten the split squat if needed.';
const FOREFOOT = 'Forefoot (metatarsalgia): wear Brooks with the met pad for all standing work, step-ups and walks.';
const EYES = 'Eyes (retinal history) and RBBB: breathe through every rep. No breath holding or straining to max, and no jumping or high-impact work.';
const BACK_OFF = 'Manageable discomfort is fine. Sharp pain, or pain that\'s worse the next morning, means back off.';
const SLEEP = 'Short sleep (about 5 hours or less) or low HRV that morning: drop one round. Don\'t skip the walk.';
const SICK = 'Sick or hurt: keep the program as is and do a short bridge (light Hip Flow, breathing, walking) until she is ready to resume.';
const FUNCTIONAL = 'Functional only: no machines of any kind, no straight leg raises, wall sits, or banded or isolated straight-leg hip work.';

export const DAILY_WALK = '20-minute walk every day. On Saturday a hike counts as the walk.';
export const DAILY_PROTEIN = 'Protein goal every day: 100 to 120 g (3 eggs plus collagen at breakfast, about 5 to 6 oz cooked meat at lunch and supper).';
export const RETEST_COPY = 'Retest on Day 75 (Tue Mar 16) or Mon Mar 15: goblet squat weight for 10 clean reps, push-up max, suitcase carry time, 4x4 average heart rate.';

const STRENGTH_A = [
  { id: 'A-goblet', name: 'Goblet squat', dose: '8 to 10', log: 'load', strengthReps: '6 to 8' },
  { id: 'A-rdl', name: 'Kettlebell RDL', dose: '8 to 10', log: 'load', strengthReps: '6 to 8' },
  { id: 'A-row', name: 'One-arm dumbbell row', dose: '8 each side', log: 'load', strengthReps: '6 to 8' },
  { id: 'A-pushup', name: 'Push-up (incline if needed)', dose: '6 to 10', log: 'reps' },
  { id: 'A-carry', name: 'Suitcase carry', dose: '30 to 40 sec each side', log: 'carry', strengthDose: '40 sec each side' },
  { id: 'A-deadbug', name: 'Dead bug', dose: '6 each side', log: 'reps' },
];

const STRENGTH_B = [
  { id: 'B-split', name: 'Split squat (short range)', dose: '6 to 8 each side', log: 'load', strengthReps: '6 to 8 each side' },
  { id: 'B-airplane', name: 'Hip airplane (hand support)', dose: '5 each side', log: 'reps' },
  { id: 'B-pulldown', name: 'Band pull-down (anchored band)', dose: '10 to 12', log: 'load' },
  { id: 'B-press', name: 'Half-kneeling one-arm dumbbell press', dose: '8 each side', log: 'load', strengthReps: '6 to 8 each side' },
  { id: 'B-pallof', name: 'Band Pallof press', dose: '8 each side', log: 'load' },
  { id: 'B-carry', name: 'Farmer carry', dose: '30 to 40 sec', log: 'carry', strengthDose: '40 sec' },
];

const STRENGTH_C = [
  { id: 'C-step', name: 'Step-up to a low step (whole foot on it)', dose: '8 each side', log: 'load', strengthReps: '6 to 8 each side' },
  { id: 'C-deadlift', name: 'Kettlebell deadlift', dose: '8 to 10', log: 'load', strengthReps: '6 to 8' },
  { id: 'C-face', name: 'Band face pull', dose: '12 to 15', log: 'load' },
  { id: 'C-floor', name: 'Dumbbell floor press', dose: '8 to 10', log: 'load', strengthReps: '6 to 8' },
  { id: 'C-carry', name: 'Goblet (front-hold) carry', dose: '30 sec', log: 'carry', strengthDose: '40 sec' },
  { id: 'C-sideplank', name: 'Side plank', dose: '2 x 20 to 30 sec each side', log: 'hold', sets: 2 },
];

const CARDIO_CORE = [
  { id: 'T-sideplank', name: 'Side plank (knees or feet)', dose: '2 x 20 to 30 sec each side', log: 'hold', sets: 2 },
  { id: 'T-birddog', name: 'Bird dog', dose: '2 x 6 each side', log: 'reps', sets: 2 },
];

const MOBILITY = [
  { id: 'M-flow', name: 'Hip Flow', dose: '15 min', log: 'flow' },
  { id: 'M-balance', name: 'Single-leg balance', dose: '3 x 30 sec each side (near a wall or counter)', log: 'hold', sets: 3 },
  { id: 'M-heeltoe', name: 'Heel-to-toe walk', dose: '3 x 20 steps', log: 'reps', sets: 3 },
  { id: 'M-9090', name: '90/90 hip switches', dose: '2 x 6 each side', log: 'reps', sets: 2 },
];

export const CHART_LIFTS = [
  { id: 'A-goblet', name: 'Goblet squat' },
  { id: 'A-rdl', name: 'Kettlebell RDL' },
  { id: 'A-row', name: 'One-arm dumbbell row' },
  { id: 'C-deadlift', name: 'Kettlebell deadlift' },
];

export function esc(s) {
  if (s == null) return '';
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export const CHICAGO = 'America/Chicago';
export const WEEK_BACK = 16;
export const WEEK_AHEAD = 8;

export function nowIso() {
  return new Date().toISOString();
}

export function chicagoNow(now = new Date()) {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: CHICAGO,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  });
  const parts = {};
  for (const part of fmt.formatToParts(now)) parts[part.type] = part.value;
  let hour = Number(parts.hour);
  if (!Number.isFinite(hour) || hour === 24) hour = 0;
  const year = Number(parts.year);
  const month = Number(parts.month);
  const day = Number(parts.day);
  const date = new Date(year, month - 1, day, 12, 0, 0);
  return { date, hour, iso: isoDate(date), weekday: parts.weekday };
}

export function isoDate(date) {
  const dt = new Date(date);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseISO(iso) {
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
}

export function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

export function daysBetween(fromIso, toIso) {
  return Math.round((parseISO(toIso) - parseISO(fromIso)) / 86400000);
}

export function weekKey(date) {
  const d = new Date(date);
  d.setHours(12, 0, 0, 0);
  const mondayOffset = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - mondayOffset);
  return isoDate(d);
}

export function shiftWeek(week, delta) {
  return isoDate(addDays(parseISO(week), delta * 7));
}

export function weekDates(week) {
  return Array.from({ length: 7 }, (_, i) => isoDate(addDays(parseISO(week), i)));
}

export function formatWeekRange(week) {
  const start = parseISO(week);
  const end = addDays(start, 6);
  const left = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const right = end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return `${left} – ${right}`;
}

export function formatPretty(iso) {
  return parseISO(iso).toLocaleDateString('en-US', {
    weekday: 'long', month: 'short', day: 'numeric',
  });
}

export function formatShort(iso) {
  return parseISO(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function programDayNumber(iso) {
  const n = daysBetween(PROGRAM_START, iso) + 1;
  if (n < 1 || n > PROGRAM_DAYS) return null;
  return n;
}

export function phaseForDay(dayNumber) {
  if (!dayNumber) return null;
  return PHASES.find((phase) => dayNumber >= phase.start && dayNumber <= phase.end) || null;
}

export function weekdayName(iso) {
  return WEEKDAYS[parseISO(iso).getDay()];
}

export function weekdayShort(iso) {
  return SHORT_DAYS[parseISO(iso).getDay()];
}

function roundsFor(dayNumber, phase) {
  if (!phase) return null;
  if (phase.id === 'foundation') return dayNumber <= 7 ? 2 : 3;
  if (phase.id === 'build') return 3;
  if (phase.id === 'reset') return 2;
  if (phase.id === 'strength') return { min: 3, max: 4, label: '3 to 4 rounds' };
  if (phase.id === 'taper') return 2;
  return null;
}

function roundCount(rounds) {
  if (!rounds) return 0;
  if (typeof rounds === 'number') return rounds;
  return rounds.max;
}

function roundLabel(rounds) {
  if (!rounds) return '';
  if (typeof rounds === 'number') return `${rounds} round${rounds === 1 ? '' : 's'}`;
  return rounds.label;
}

function effortCopy(phase, dayNumber) {
  if (!phase) return '';
  if (phase.id === 'foundation') {
    const rounds = dayNumber <= 7 ? '2 rounds week 1, then 3 rounds.' : '3 rounds.';
    return `${rounds} Light to moderate loads, stop 3 reps short. Learn the patterns.`;
  }
  if (phase.id === 'build') return '3 rounds. When every set hits the top of the rep range, add weight next time. Stop 2 reps short.';
  if (phase.id === 'reset') return '2 rounds, same loads, easy.';
  if (phase.id === 'strength') return '3 to 4 rounds, heavier, 6 to 8 reps on squat, RDL/deadlift, split squat, step-up, row and press. Carries 40 sec. Stop 1 to 2 reps short.';
  if (phase.id === 'taper') return '2 rounds, lighter. Retest on Day 75 (Tue Mar 16) or Mon Mar 15: goblet squat weight for 10 clean reps, push-up max, suitcase carry time, 4x4 average heart rate.';
  return '';
}

function cardioPlan(phase) {
  if (!phase) return null;
  if (phase.id === 'foundation') {
    return {
      rounds: 4,
      hardMin: 3,
      easyMin: 3,
      summary: '4 rounds of 3 min hard / 3 min easy',
      label: '4 x (3 min hard / 3 min easy)',
    };
  }
  if (phase.id === 'reset') {
    return {
      rounds: 3,
      hardMin: 4,
      easyMin: 3,
      summary: '3 rounds of 4x4',
      label: '3 x (4 min hard / 3 min easy)',
    };
  }
  if (phase.id === 'taper') {
    return {
      rounds: 4,
      hardMin: 4,
      easyMin: 3,
      summary: 'Easy 4x4 or retest',
      label: 'Easy 4x4 or retest',
    };
  }
  if (phase.id === 'strength') {
    return {
      rounds: 4,
      hardMin: 4,
      easyMin: 3,
      summary: 'Full 4x4, aim for the top of the heart rate range',
      label: 'Full 4x4 (4 min hard / 3 min easy)',
    };
  }
  return {
    rounds: 4,
    hardMin: 4,
    easyMin: 3,
    summary: 'Full 4x4 (4 min hard / 3 min easy)',
    label: 'Full 4x4 (4 min hard / 3 min easy)',
  };
}

function withRounds(exercises, rounds, phase) {
  const count = roundCount(rounds);
  return exercises.map((ex) => {
    const dose = phase?.id === 'strength' && ex.strengthDose
      ? ex.strengthDose
      : phase?.id === 'strength' && ex.strengthReps
        ? ex.strengthReps
        : ex.dose;
    const sets = ex.sets || (ex.log === 'flow' ? undefined : count);
    return {
      ...ex,
      dose: sets && ex.log !== 'flow' && !ex.sets ? `${roundLabel(rounds)} · ${dose}` : dose,
      baseDose: dose,
      sets,
    };
  });
}

function sessionKind(iso) {
  const day = parseISO(iso).getDay();
  if (day === 1) return 'A';
  if (day === 2) return 'cardio';
  if (day === 3) return 'B';
  if (day === 4) return 'mobility';
  if (day === 5) return 'C';
  if (day === 6) return 'saturday';
  return 'sunday';
}

export function limitsFor(kind) {
  const limits = [FOREFOOT, EYES, BACK_OFF, SLEEP, SICK, FUNCTIONAL];
  if (kind === 'A' || kind === 'B' || kind === 'C' || kind === 'mobility') limits.unshift(HIP_BACK);
  return limits;
}

export function planForDate(iso) {
  const dayNumber = programDayNumber(iso);
  const phase = phaseForDay(dayNumber);
  const kind = sessionKind(iso);
  const weekday = weekdayName(iso);
  const inProgram = dayNumber != null;
  const rounds = inProgram ? roundsFor(dayNumber, phase) : null;
  const walkLabel = kind === 'saturday' ? '20-min walk (a hike counts as the walk)' : '20-min walk';
  const daily = {
    walk: walkLabel,
    protein: '100-120 g protein',
    walkCopy: DAILY_WALK,
    proteinCopy: DAILY_PROTEIN,
  };

  if (!inProgram) {
    const before = iso < PROGRAM_START;
    return {
      iso,
      dayNumber: null,
      phase: null,
      weekday,
      kind: 'off',
      title: before ? 'Before Day 1' : 'After Day 75',
      minutes: '',
      rounds: null,
      roundLabel: '',
      effort: before
        ? 'The 75 Day Faithful challenge starts Fri Jan 1, 2027.'
        : 'The 75 Day Faithful challenge ended Tue Mar 16, 2027.',
      rest: true,
      restCopy: before ? 'No planned workout yet.' : 'No planned workout.',
      sections: [],
      limits: [FOREFOOT],
      daily,
      retest: false,
      cardio: null,
    };
  }

  if (kind === 'sunday') {
    return {
      iso,
      dayNumber,
      phase,
      weekday,
      kind,
      title: 'Rest',
      minutes: '',
      rounds: null,
      roundLabel: '',
      effort: 'Sunday: no workout (twins). Walk and protein only.',
      rest: true,
      restCopy: 'Sunday: no workout (twins). Walk and protein only.',
      sections: [],
      limits: [FOREFOOT, SLEEP, SICK],
      daily,
      retest: false,
      cardio: null,
    };
  }

  if (kind === 'saturday') {
    return {
      iso,
      dayNumber,
      phase,
      weekday,
      kind,
      title: 'No planned workout',
      minutes: '',
      rounds: null,
      roundLabel: '',
      effort: 'Saturday: no planned workout. Walk (or easy hike) and protein only.',
      rest: true,
      restCopy: 'Saturday: no planned workout. Walk (or easy hike) and protein only.',
      sections: [],
      limits: [FOREFOOT, SLEEP, SICK],
      daily,
      retest: false,
      cardio: null,
    };
  }

  if (kind === 'cardio') {
    const cardio = cardioPlan(phase);
    const retest = iso === '2027-03-15' || iso === '2027-03-16';
    return {
      iso,
      dayNumber,
      phase,
      weekday,
      kind,
      title: 'Cardio',
      subtitle: 'Norwegian 4x4 + core',
      minutes: '35 to 40 min',
      rounds: cardio.rounds,
      roundLabel: cardio.label,
      effort: cardio.summary,
      rest: false,
      restCopy: '',
      sections: [
        {
          title: 'Cardio',
          exercises: [
            { id: 'T-warmup', name: '5 min easy walk warm-up', dose: '5 min', log: 'flow' },
            {
              id: 'T-4x4',
              name: 'Norwegian 4x4 outdoors',
              dose: cardio.label,
              log: 'intervals',
              intervals: cardio.rounds,
              hardMin: cardio.hardMin,
              easyMin: cardio.easyMin,
              cue: phase.id === 'foundation'
                ? 'Norwegian 4x4 outdoors: brisk uphill walking or step-ups onto a low step with the whole foot on it, 3 min hard, then 3 min easy. Repeat 4 times. About 140 to 156 bpm.'
                : phase.id === 'reset'
                  ? 'Norwegian 4x4 outdoors: brisk uphill walking or step-ups onto a low step with the whole foot on it, 4 min at about 140 to 156 bpm, then 3 min easy. Repeat 3 times.'
                  : 'Norwegian 4x4 outdoors: brisk uphill walking or step-ups onto a low step with the whole foot on it, 4 min at about 140 to 156 bpm, then 3 min easy. Repeat 4 times.',
            },
            { id: 'T-cooldown', name: '5 min easy cool-down', dose: '5 min', log: 'flow' },
          ],
        },
        { title: 'Core', exercises: CARDIO_CORE.map((ex) => ({ ...ex })) },
      ],
      limits: limitsFor(kind),
      daily,
      retest,
      cardio,
    };
  }

  if (kind === 'mobility') {
    return {
      iso,
      dayNumber,
      phase,
      weekday,
      kind,
      title: 'Mobility & Balance',
      subtitle: 'Hip Flow + balance work',
      minutes: '20 to 25 min',
      rounds: null,
      roundLabel: '',
      effort: phase.id === 'reset' ? 'Reset week. Same work, easy.' : '',
      rest: false,
      restCopy: '',
      sections: [{ title: 'Mobility + Balance', exercises: MOBILITY.map((ex) => ({ ...ex })) }],
      limits: limitsFor(kind),
      daily,
      retest: false,
      cardio: null,
    };
  }

  const catalog = kind === 'A' ? STRENGTH_A : kind === 'B' ? STRENGTH_B : STRENGTH_C;
  const titles = {
    A: 'Strength A',
    B: 'Strength B',
    C: 'Strength C',
  };
  const blurbs = {
    A: 'Strength A: squat, hinge, push, pull, carry, core',
    B: 'Strength B: lunge, single leg, pull, press, anti-rotation, carry',
    C: 'Strength C: step-up, hinge, push, pull, carry, core',
  };
  const retest = iso === '2027-03-15' || iso === '2027-03-16';
  return {
    iso,
    dayNumber,
    phase,
    weekday,
    kind,
    title: titles[kind],
    subtitle: blurbs[kind],
    minutes: '35 to 40 min',
    rounds,
    roundLabel: roundLabel(rounds),
    effort: effortCopy(phase, dayNumber),
    rest: false,
    restCopy: '',
    sections: [
      {
        title: 'Warm-up',
        exercises: [{ id: `${kind}-hipflow`, name: 'Hip Flow', dose: '5 min', log: 'flow' }],
      },
      { title: titles[kind], exercises: withRounds(catalog, rounds, phase) },
    ],
    limits: limitsFor(kind),
    daily,
    retest,
    cardio: null,
  };
}

export function sessionExercises(plan) {
  return (plan?.sections || []).flatMap((section) => section.exercises || []);
}

export function findExercise(plan, exId) {
  for (const section of plan?.sections || []) {
    const idx = (section.exercises || []).findIndex((ex) => ex.id === exId);
    if (idx !== -1) return { section, exercise: section.exercises[idx], index: idx };
  }
  return null;
}

export function isExerciseDone(ex, entry) {
  if (!entry) return false;
  if (entry.done) return true;
  if (ex?.log === 'intervals') {
    const n = ex.intervals || 4;
    const rows = entry.intervals || [];
    return rows.length >= n && rows.slice(0, n).every((row) => row && row.done);
  }
  return false;
}

export function isSessionDone(plan, log) {
  if (!plan || plan.rest) return !!(log && log.walk && log.protein);
  const exercises = sessionExercises(plan);
  if (!exercises.length || !log) return false;
  return exercises.every((ex) => isExerciseDone(ex, log.exercises?.[ex.id]));
}

export function sessionDoneCount(plan, log) {
  const exercises = sessionExercises(plan);
  const done = exercises.filter((ex) => isExerciseDone(ex, log?.exercises?.[ex.id])).length;
  return { done, total: exercises.length };
}

export function emptyExerciseLog(ex, at = nowIso()) {
  if (ex.log === 'intervals') {
    const n = ex.intervals || 4;
    return {
      done: false,
      intervals: Array.from({ length: n }, () => ({ done: false, hr: '' })),
      note: '',
      updatedAt: at,
    };
  }
  if (ex.log === 'flow') return { done: false, note: '', updatedAt: at };
  const n = ex.sets || 3;
  return {
    done: false,
    sets: Array.from({ length: n }, () => ({ reps: '', lb: '', sec: '' })),
    note: '',
    updatedAt: at,
  };
}

export function blankDayLog(iso, at = nowIso()) {
  return {
    date: iso,
    updatedAt: at,
    walk: false,
    protein: false,
    notes: '',
    exercises: {},
  };
}

export function defaultProgram() {
  return { id: PROGRAM_ID, start: PROGRAM_START, end: PROGRAM_END };
}

export function blankState(at = nowIso()) {
  return {
    version: STATE_VERSION,
    updatedAt: at,
    program: { updatedAt: '', ...defaultProgram() },
    logs: {},
    checkins: {},
    carried: {},
    archive: null,
    migratedFrom: null,
  };
}

function isObj(v) {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

function isDayLogKey(key) {
  return /^\d{4}-\d{2}-\d{2}$/.test(key);
}

export function migrateToFaithful(input) {
  if (!isObj(input)) return null;
  if (input.version === STATE_VERSION && input.program?.id === PROGRAM_ID) {
    return sanitizeV3(input);
  }
  if (input.version !== 2 && input.version !== STATE_VERSION) return null;
  const at = typeof input.updatedAt === 'string' ? input.updatedAt : nowIso();
  const next = blankState(at);
  const previousLogs = isObj(input.logs) ? input.logs : {};
  const kept = {};
  const archivedLogs = {};
  for (const [key, value] of Object.entries(previousLogs)) {
    if (isDayLogKey(key) && isObj(value)) kept[key] = value;
    else archivedLogs[key] = value;
  }
  next.logs = kept;
  next.checkins = isObj(input.checkins) ? input.checkins : {};
  next.carried = isObj(input.carried) ? input.carried : {};
  const priorArchive = isObj(input.archive) ? input.archive : null;
  const hadPrior = Object.keys(archivedLogs).length || priorArchive || input.program?.days;
  next.archive = hadPrior ? {
    updatedAt: at,
    previousProgram: input.program || null,
    previousLogs: archivedLogs,
    sessions: priorArchive?.sessions || [],
    progress: priorArchive?.progress || [],
    customExercises: priorArchive?.customExercises || [],
  } : priorArchive;
  next.migratedFrom = input.version === 2 ? 'weekly-v2' : (typeof input.migratedFrom === 'string' ? input.migratedFrom : null);
  return next;
}

function sanitizeV3(input) {
  const fresh = blankState(typeof input.updatedAt === 'string' ? input.updatedAt : nowIso());
  fresh.program.updatedAt = typeof input.program?.updatedAt === 'string' ? input.program.updatedAt : '';
  fresh.logs = isObj(input.logs) ? input.logs : {};
  fresh.checkins = isObj(input.checkins) ? input.checkins : {};
  fresh.carried = isObj(input.carried) ? input.carried : {};
  fresh.archive = isObj(input.archive) ? input.archive : null;
  fresh.migratedFrom = typeof input.migratedFrom === 'string' ? input.migratedFrom : null;
  return fresh;
}

export function sanitizeState(input) {
  if (!isObj(input)) return null;
  if (input.version === 2 || (input.version === STATE_VERSION && input.program?.id !== PROGRAM_ID)) {
    return migrateToFaithful(input);
  }
  if (input.version !== STATE_VERSION) return null;
  return sanitizeV3(input);
}

function maxIso(a, b) {
  const as = a || '';
  const bs = b || '';
  return as >= bs ? as : bs;
}

function newerRecord(a, b) {
  if (!a) return b;
  if (!b) return a;
  return (a.updatedAt || '') >= (b.updatedAt || '') ? a : b;
}

function mergeMaps(a = {}, b = {}) {
  const out = {};
  for (const key of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) {
    out[key] = newerRecord(a?.[key], b?.[key]);
  }
  return out;
}

function mergeCarried(a = {}, b = {}) {
  const out = {};
  for (const id of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) {
    const byDate = new Map();
    for (const item of [...(a?.[id] || []), ...(b?.[id] || [])]) {
      if (!item || !item.date) continue;
      const prev = byDate.get(item.date);
      if (!prev || (item.updatedAt || '') >= (prev.updatedAt || '')) byDate.set(item.date, item);
    }
    out[id] = [...byDate.values()].sort((x, y) => String(x.date).localeCompare(String(y.date)));
  }
  return out;
}

function mergeArchive(a, b) {
  if (!a) return b || null;
  if (!b) return a;
  const sessions = new Map();
  for (const session of [...(a.sessions || []), ...(b.sessions || [])]) {
    if (!session) continue;
    sessions.set(`${session.week}:${session.dayKey}`, session);
  }
  const progress = new Map();
  for (const row of [...(a.progress || []), ...(b.progress || [])]) {
    if (!row) continue;
    progress.set(`${row.id}:${row.week}`, row);
  }
  const custom = new Map();
  for (const ex of [...(a.customExercises || []), ...(b.customExercises || [])]) {
    if (ex?.id) custom.set(ex.id, ex);
  }
  return {
    updatedAt: maxIso(a.updatedAt, b.updatedAt),
    previousProgram: a.previousProgram || b.previousProgram || null,
    previousLogs: { ...(b.previousLogs || {}), ...(a.previousLogs || {}) },
    sessions: [...sessions.values()].sort((x, y) => String(x.date).localeCompare(String(y.date)) || String(x.dayKey).localeCompare(String(y.dayKey))),
    progress: [...progress.values()].sort((x, y) => x.week - y.week || String(x.name).localeCompare(String(y.name))),
    customExercises: [...custom.values()],
  };
}

export function sameContent(a, b) {
  if (!a || !b) return false;
  const pick = (s) => JSON.stringify({
    program: s.program,
    logs: s.logs,
    checkins: s.checkins,
    carried: s.carried,
    archive: s.archive,
  });
  return pick(a) === pick(b);
}

export function mergeState(local, remote) {
  const a = local ? sanitizeState(local) : null;
  const b = remote ? sanitizeState(remote) : null;
  if (!a) return b;
  if (!b) return a;
  return sanitizeState({
    version: STATE_VERSION,
    updatedAt: maxIso(a.updatedAt, b.updatedAt),
    program: { ...defaultProgram(), updatedAt: maxIso(a.program?.updatedAt, b.program?.updatedAt) },
    logs: mergeMaps(a.logs, b.logs),
    checkins: mergeMaps(a.checkins, b.checkins),
    carried: mergeCarried(a.carried, b.carried),
    archive: mergeArchive(a.archive, b.archive),
    migratedFrom: a.migratedFrom || b.migratedFrom || null,
  });
}

const PROG_NAMES = {
  'prog-goblet': 'Goblet Squat',
  'prog-rdl': 'KB RDL',
};

function parseMaybe(value) {
  if (typeof value !== 'string') return null;
  try { return JSON.parse(value); } catch { return null; }
}

export function migrateLegacy(state, entries) {
  const base = sanitizeState(state) || blankState();
  const map = entries || {};
  const keys = Object.keys(map);
  if (!keys.length) {
    base.migratedFrom = base.migratedFrom || 'none';
    return base;
  }
  const sessions = [];
  const progress = [];
  for (const [key, value] of Object.entries(map)) {
    const log = key.match(/^log:wk(\d+):([ABCM]):(.+)$/);
    if (log) {
      sessions.push({
        weekNumber: Number(log[1]),
        week: weekKey(addDays(parseISO(LEGACY_START), (Number(log[1]) - 1) * 7)),
        dayKey: log[2],
        date: isoDate(addDays(parseISO(LEGACY_START), (Number(log[1]) - 1) * 7 + (log[2] === 'A' ? 0 : log[2] === 'B' ? 2 : log[2] === 'C' ? 4 : 1))),
        notes: '',
        exercises: [{ id: log[3], name: log[3], completed: !!(parseMaybe(value) || {}).completed }],
      });
      continue;
    }
    const prog = key.match(/^prog:([^:]+):wk(\d+)$/);
    if (prog && String(value || '').trim()) {
      progress.push({
        id: prog[1],
        name: PROG_NAMES[prog[1]] || prog[1],
        week: Number(prog[2]),
        value: String(value),
      });
    }
  }
  const storedProgram = parseMaybe(map['program-v1']);
  return sanitizeState({
    ...base,
    updatedAt: nowIso(),
    archive: mergeArchive(base.archive, {
      updatedAt: LEGACY_STAMP,
      sessions,
      progress,
      customExercises: [],
      previousProgram: storedProgram,
      previousLogs: {},
    }),
    migratedFrom: 'local-v1',
  });
}

function maxLb(sets) {
  const nums = [];
  for (const set of sets || []) {
    const direct = Number(set?.lb);
    if (Number.isFinite(direct) && direct > 0) nums.push(direct);
    const written = String(set?.reps || '').match(/(\d+(?:\.\d+)?)\s*(?:lb|lbs)\b/i);
    if (written) nums.push(Number(written[1]));
  }
  return nums.length ? Math.max(...nums) : null;
}

export function loadPoints(state, exerciseId) {
  const points = [];
  for (const item of state?.carried?.[exerciseId] || []) {
    const lb = maxLb(item.sets);
    if (!lb) continue;
    points.push({ date: item.date, lb, source: 'carried' });
  }
  for (const [key, log] of Object.entries(state?.logs || {})) {
    const entry = log?.exercises?.[exerciseId];
    const lb = maxLb(entry?.sets);
    if (!lb) continue;
    points.push({ date: log.date || key, lb, source: 'log' });
  }
  return points.sort((a, b) => String(a.date).localeCompare(String(b.date))).slice(-8);
}

export function checkinPoints(state, weeks) {
  return weeks.map((week) => {
    const row = state?.checkins?.[week] || {};
    const num = (v) => (Number.isInteger(v) && v >= 1 && v <= 5 ? v : null);
    return {
      week,
      energy: num(row.energy),
      sleep: num(row.sleep),
      motivation: num(row.motivation),
    };
  });
}

export function clampScore(v) {
  const n = Number(v);
  if (!Number.isInteger(n) || n < 1 || n > 5) return null;
  return n;
}

export function earliestWeek(state, today = new Date()) {
  let min = weekKey(today);
  const programStartWeek = weekKey(parseISO(PROGRAM_START));
  if (programStartWeek < min) min = programStartWeek;
  for (const key of [...Object.keys(state?.logs || {}), ...Object.keys(state?.checkins || {})]) {
    const week = isDayLogKey(key) ? weekKey(parseISO(key)) : key.slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(week) && week < min) min = week;
  }
  return min;
}

export function weekBounds(state, today = new Date()) {
  const current = weekKey(today);
  const dataEarliest = earliestWeek(state, today);
  const windowEarliest = shiftWeek(current, -WEEK_BACK);
  const programEarliest = weekKey(parseISO(PROGRAM_START));
  const programLatest = weekKey(parseISO(PROGRAM_END));
  const windowLatest = shiftWeek(current, WEEK_AHEAD);
  let earliest = dataEarliest < windowEarliest ? dataEarliest : windowEarliest;
  if (programEarliest < earliest) earliest = programEarliest;
  let latest = windowLatest > programLatest ? windowLatest : programLatest;
  if (current > latest) latest = current;
  return { current, earliest, latest };
}

export function shiftWithinBounds(week, delta, bounds) {
  const next = shiftWeek(week, delta);
  if (next < bounds.earliest || next > bounds.latest) return week;
  return next;
}

export function dayProgress(state, iso) {
  const plan = planForDate(iso);
  const log = state?.logs?.[iso] || {};
  const session = sessionDoneCount(plan, log);
  return {
    plan,
    walk: !!log.walk,
    protein: !!log.protein,
    sessionDone: plan.rest ? true : session.total > 0 && session.done === session.total,
    session,
  };
}

export function encouragement(plan) {
  if (!plan) return '';
  if (plan.kind === 'sunday') return 'Sunday: no workout (twins). Walk and protein only.';
  if (plan.kind === 'saturday') return 'Saturday: no planned workout. Walk (or easy hike) and protein only.';
  if (plan.kind === 'cardio') return plan.effort;
  if (plan.kind === 'mobility') return 'Hip Flow + balance work.';
  if (plan.rest) return plan.effort;
  return plan.effort;
}

// Kept so older tests and imports that still mention slots do not explode if a
// cached copy asks for them. The live app plans by calendar date.
export const SLOTS = [
  { id: 'A', short: 'Mon', label: 'Strength A' },
  { id: 'cardio', short: 'Tue', label: 'Cardio' },
  { id: 'B', short: 'Wed', label: 'Strength B' },
  { id: 'mobility', short: 'Thu', label: 'Mobility & Balance' },
  { id: 'C', short: 'Fri', label: 'Strength C' },
];

export function suggestSlot(date) {
  return sessionKind(isoDate(date));
}

export function plannedDate(week, slot) {
  const offset = { A: 0, cardio: 1, B: 2, mobility: 3, C: 4, saturday: 5, sunday: 6, H: 5, M: 0 }[slot] ?? 0;
  return isoDate(addDays(parseISO(week), offset));
}

export function mobilityKeys() {
  return [];
}

export function weekStatus(state, week) {
  const dates = weekDates(week);
  const days = dates.map((iso) => dayProgress(state, iso));
  const walks = days.filter((day) => day.walk).length;
  const proteins = days.filter((day) => day.protein).length;
  const sessions = days.filter((day) => !day.plan.rest && day.sessionDone).length;
  return { days, walks, proteins, sessions, kept: walks >= 5 };
}

export function currentStreak(state, today = new Date()) {
  let iso = isoDate(today);
  if (!state?.logs?.[iso]?.walk) iso = isoDate(addDays(parseISO(iso), -1));
  let n = 0;
  while (n < 90 && state?.logs?.[iso]?.walk) {
    n += 1;
    iso = isoDate(addDays(parseISO(iso), -1));
  }
  return n;
}

export function recentWeeks(today = new Date(), count = 8) {
  const weeks = [];
  let week = weekKey(today);
  for (let i = 0; i < count; i += 1) {
    weeks.push(week);
    week = shiftWeek(week, -1);
  }
  return weeks.reverse();
}

export function hikePoints() {
  return [];
}
