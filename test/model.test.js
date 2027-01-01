import test from 'node:test';
import assert from 'node:assert/strict';
import {
  blankState,
  chicagoNow,
  mergeState,
  phaseLabel,
  planForDate,
  programDayNumber,
  sanitizeState,
  sessionExercises,
  shiftWeek,
  shiftWithinBounds,
  weekBounds,
  weekKey,
} from '../lib/model.js';

test('Chicago Sunday evening stays Sunday, not Monday UTC', () => {
  const evening = chicagoNow(new Date('2026-11-02T03:00:00.000Z'));
  assert.equal(evening.iso, '2026-11-01');
  assert.equal(evening.hour, 21);
  assert.equal(weekKey(evening.date), '2026-10-26');

  const monday = chicagoNow(new Date('2026-11-02T06:30:00.000Z'));
  assert.equal(monday.iso, '2026-11-02');
  assert.equal(weekKey(monday.date), '2026-11-02');
});

test('Jan 1 2027 is Foundation, week 1, Strength C, 2 rounds', () => {
  const plan = planForDate('2027-01-01');
  assert.equal(programDayNumber('2027-01-01'), 1);
  assert.equal(plan.phaseLabel, 'Foundation, week 1');
  assert.equal(phaseLabel(1), 'Foundation, week 1');
  assert.equal(plan.title, 'Strength C');
  assert.equal(plan.roundLabel, '2 rounds');
  const names = sessionExercises(plan).map((ex) => ex.name);
  assert.deepEqual(names, [
    'Hip Flow',
    'Step-up to a low step (whole foot on it)',
    'Kettlebell deadlift',
    'Band face pull',
    'Dumbbell floor press',
    'Goblet (front-hold) carry',
    'Side plank',
  ]);
});

test('Sunday is rest with no planned workout', () => {
  const plan = planForDate('2027-01-03');
  assert.equal(plan.kind, 'sunday');
  assert.equal(plan.rest, true);
  assert.match(plan.restCopy, /no workout \(twins\)/);
  assert.equal(sessionExercises(plan).length, 0);
  assert.equal(plan.daily, undefined);
});

test('Tuesday Jan 5 is Foundation cardio with 4 x 3 min hard / 3 min easy', () => {
  const plan = planForDate('2027-01-05');
  assert.equal(plan.phaseLabel, 'Foundation, week 1');
  assert.equal(plan.title, 'Cardio');
  assert.equal(plan.roundLabel, '4 x (3 min hard / 3 min easy)');
  const intervals = sessionExercises(plan).find((ex) => ex.id === 'T-4x4');
  assert.equal(intervals.intervals, 4);
  assert.equal(intervals.hardMin, 3);
  assert.equal(intervals.easyMin, 3);
});

test('Feb 12 is Reset, week 1', () => {
  const plan = planForDate('2027-02-12');
  assert.equal(plan.phaseLabel, 'Reset, week 1');
  assert.equal(plan.title, 'Strength C');
  assert.equal(plan.roundLabel, '2 rounds');
});

test('Mar 16 is Taper, week 1 with the retest', () => {
  const plan = planForDate('2027-03-16');
  assert.equal(plan.phaseLabel, 'Taper & retest, week 1');
  assert.equal(plan.title, 'Cardio');
  assert.match(plan.effort, /Easy 4x4 or retest/);
  assert.equal(plan.retest, true);
});

test('weeks can move through the program and Today can return', () => {
  const state = blankState();
  const today = new Date(2027, 0, 1, 12);
  const bounds = weekBounds(state, today);
  assert.equal(bounds.current, '2026-12-28');
  assert.ok(bounds.latest >= weekKey(new Date(2027, 2, 16, 12)));
  assert.equal(shiftWithinBounds('2026-12-28', 1, bounds), '2027-01-04');
  assert.equal(shiftWithinBounds('2026-12-28', -1, bounds), '2026-12-21');
  assert.equal(shiftWithinBounds(bounds.latest, 1, bounds), bounds.latest);
  assert.equal(shiftWeek('2027-03-15', 0), '2027-03-15');
});

test('old weekly saves migrate without dropping check-ins or session logs', () => {
  const old = {
    version: 2,
    updatedAt: '2026-12-01T00:00:00.000Z',
    program: { updatedAt: '', days: { A: { sections: [] }, B: { sections: [] }, M: { sections: [] } } },
    logs: { '2026-10-26:H': { done: true, miles: '2.5', updatedAt: '2026-11-01T00:00:00.000Z' } },
    checkins: { '2026-10-26': { energy: 4, updatedAt: '2026-11-01T00:00:00.000Z' } },
    carried: {},
    archive: null,
    migratedFrom: 'none',
  };
  const next = sanitizeState(old);
  assert.equal(next.version, 3);
  assert.equal(next.program.id, 'strength-foundation');
  assert.equal(next.checkins['2026-10-26'].energy, 4);
  assert.equal(next.archive.previousLogs['2026-10-26:H'].miles, '2.5');
});

test('a saved 75-day document keeps dated session notes', () => {
  const saved = blankState('2027-01-01T00:00:00.000Z');
  saved.program.id = '75-day-faithful';
  saved.logs['2027-01-01'] = {
    date: '2027-01-01',
    notes: 'felt steady',
    exercises: {},
    updatedAt: '2027-01-01T12:00:00.000Z',
  };
  const next = sanitizeState(saved);
  assert.equal(next.program.id, 'strength-foundation');
  assert.equal(next.logs['2027-01-01'].notes, 'felt steady');
});

test('merge keeps session notes from both phones', () => {
  const local = blankState('2027-01-01T00:00:00.000Z');
  local.logs['2027-01-01'] = { date: '2027-01-01', notes: 'phone', exercises: {}, updatedAt: '2027-01-01T12:00:00.000Z' };
  const remote = blankState('2027-01-01T00:00:00.000Z');
  remote.logs['2027-01-02'] = { date: '2027-01-02', notes: 'cloud', exercises: {}, updatedAt: '2027-01-02T12:00:00.000Z' };
  const merged = mergeState(local, remote);
  assert.equal(merged.logs['2027-01-01'].notes, 'phone');
  assert.equal(merged.logs['2027-01-02'].notes, 'cloud');
});

test('strength days show the hip and shoe limits from the plan', () => {
  const plan = planForDate('2027-01-01');
  assert.ok(plan.limits.some((line) => line.includes('pain-free range')));
  assert.ok(plan.limits.some((line) => line.includes('Brooks with the met pad')));
  assert.ok(plan.limits.some((line) => line.includes('No breath holding')));
  assert.ok(plan.limits.some((line) => line.includes('no machines')));
  assert.ok(plan.limits.some((line) => line.includes('drop one round')));
});
