// Run: npm test (node --test, Node 23.6+ strips the types itself).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  complete, decodePrompt, dismissLesson, emptyPrompt, encodePrompt, fromStored, lessonKey, mergePrompts,
  MAX_DISMISSED, samePrompt, shouldShow,
} from '../src/support-core.ts';

const AZ = 'AZ-900/cloud-concepts';
const AZ2 = 'AZ-900/regions';
const PY = 'PY-101/variables';
const SD = 'ASA-101/agent-loop';

test('first-time learner: shows on any lesson', () => {
  const p = emptyPrompt();
  for (const id of [AZ, PY, SD]) assert.equal(shouldShow(p, id), true);
});

test('no lesson id: never shows', () => {
  assert.equal(shouldShow(emptyPrompt(), ''), false);
});

test('coffee: never shows again, on any course', () => {
  const p = complete(emptyPrompt(), 'coffee', new Date('2026-12-09T10:00:00Z'));
  assert.equal(p.status, 'support_completed');
  assert.equal(p.completedAction, 'coffee');
  assert.equal(p.completedAt, '2026-12-09T10:00:00.000Z');
  for (const id of [AZ, AZ2, PY, SD]) assert.equal(shouldShow(p, id), false);
});

test('LinkedIn: never shows again, on any course', () => {
  const p = complete(emptyPrompt(), 'linkedin');
  assert.equal(p.status, 'referral_completed');
  for (const id of [AZ, PY, SD]) assert.equal(shouldShow(p, id), false);
});

test('maybe later: hidden on that lesson only', () => {
  const p = dismissLesson(emptyPrompt(), AZ);
  assert.equal(p.status, 'not_shown');
  assert.equal(shouldShow(p, AZ), false);
  assert.equal(shouldShow(p, AZ2), true);
  assert.equal(shouldShow(p, PY), true);
});

test('refresh of a dismissed lesson: still hidden after a cookie round trip', () => {
  const p = decodePrompt(encodePrompt(dismissLesson(emptyPrompt(), AZ)));
  assert.equal(shouldShow(p, AZ), false);
  assert.equal(shouldShow(p, PY), true);
});

test('a dismissal never overwrites a completion', () => {
  const done = complete(emptyPrompt(), 'coffee');
  assert.equal(dismissLesson(done, AZ), done);
  // ...and a later click cannot replace the first one
  assert.equal(complete(done, 'linkedin'), done);
});

test('merge: completion beats not_shown, from either side', () => {
  const done = complete(emptyPrompt(), 'linkedin');
  const dismissed = dismissLesson(emptyPrompt(), PY);
  for (const m of [mergePrompts(done, dismissed), mergePrompts(dismissed, done)]) {
    assert.equal(m.status, 'referral_completed');
    assert.equal(shouldShow(m, SD), false);
    assert.ok(m.dismissedLessons.includes(lessonKey(PY)));
  }
});

test('merge: two completions keep the earlier one', () => {
  const a = complete(emptyPrompt(), 'coffee', new Date('2026-12-01T00:00:00Z'));
  const b = complete(emptyPrompt(), 'linkedin', new Date('2026-12-05T00:00:00Z'));
  assert.equal(mergePrompts(a, b).status, 'support_completed');
  assert.equal(mergePrompts(b, a).status, 'support_completed');
});

test('merge: dismissed lessons are united without duplicates', () => {
  const a = dismissLesson(dismissLesson(emptyPrompt(), AZ), PY);
  const b = dismissLesson(dismissLesson(emptyPrompt(), PY), SD);
  const m = mergePrompts(a, b);
  assert.deepEqual(new Set(m.dismissedLessons), new Set([AZ, PY, SD].map(lessonKey)));
  assert.equal(m.dismissedLessons.length, 3);
});

test('merge is idempotent', () => {
  const p = dismissLesson(complete(emptyPrompt(), 'coffee'), AZ);
  assert.ok(samePrompt(mergePrompts(p, p), p));
});

test('cookie round trip keeps status and completion time (to the second)', () => {
  const p = complete(dismissLesson(emptyPrompt(), AZ), 'linkedin', new Date('2026-12-09T10:11:12Z'));
  const q = decodePrompt(encodePrompt(p));
  assert.equal(q.status, 'referral_completed');
  assert.equal(q.completedAction, 'linkedin');
  assert.equal(q.completedAt, '2026-12-09T10:11:12.000Z');
  assert.deepEqual(q.dismissedLessons, [lessonKey(AZ)]);
});

test('garbage or old cookies read as a fresh state', () => {
  for (const raw of [null, '', 'x', '2~s~~', '1~z~~', '1~n~~<script>.ok']) {
    const p = decodePrompt(raw);
    assert.equal(p.status, 'not_shown');
    assert.ok(p.dismissedLessons.every((k) => /^[0-9a-z]{1,7}$/.test(k)));
  }
});

test('dismissed list stays small enough for a cookie', () => {
  let p = emptyPrompt();
  for (let i = 0; i < MAX_DISMISSED + 50; i++) p = dismissLesson(p, `AZ-104/topic-${i}`);
  assert.equal(p.dismissedLessons.length, MAX_DISMISSED);
  assert.ok(encodePrompt(p).length < 1700, `cookie value is ${encodePrompt(p).length} chars`);
  // the most recent ones are kept
  assert.equal(shouldShow(p, `AZ-104/topic-${MAX_DISMISSED + 49}`), false);
});

test('lessonKey is stable and short', () => {
  assert.equal(lessonKey(AZ), lessonKey(AZ));
  assert.notEqual(lessonKey(AZ), lessonKey(AZ2));
  assert.match(lessonKey(AZ), /^[0-9a-z]{1,7}$/);
});

test('account copy: unknown status reads as not_shown, completion keeps a time', () => {
  assert.equal(fromStored({ status: 'hacked' }).status, 'not_shown');
  assert.equal(fromStored(null).status, 'not_shown');
  const p = fromStored({ status: 'support_completed', completedAt: '' });
  assert.equal(p.status, 'support_completed');
  assert.ok(p.completedAt);
  assert.deepEqual(fromStored({ status: 'not_shown', dismissed: `${lessonKey(AZ)}.bad!` }).dismissedLessons, [lessonKey(AZ)]);
});
