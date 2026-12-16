import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContact } from '../server/contact.mjs';

const valid = { name: 'A visitor', email: 'visitor@example.com', message: 'Hello, I would love to connect!', topic: 'Collaboration' };

test('accepts a valid message and normalizes whitespace', () => {
  const result = validateContact({ ...valid, name: '  A visitor  ' });
  assert.equal(result.data.name, 'A visitor');
  assert.equal(result.data.topic, 'Collaboration');
  assert.ok(result.data.receivedAt);
});
test('rejects invalid names and emails', () => {
  assert.ok(validateContact({ ...valid, name: 'A' }).error);
  assert.ok(validateContact({ ...valid, email: 'invalid' }).error);
});
test('rejects short and oversized messages', () => {
  assert.ok(validateContact({ ...valid, message: 'Hi' }).error);
  assert.ok(validateContact({ ...valid, message: 'a'.repeat(5001) }).error);
});
test('normalizes unknown topics and safely ignores the honeypot', () => {
  assert.equal(validateContact({ ...valid, topic: 'Invalid' }).data.topic, 'A conversation');
  assert.equal(validateContact({ ...valid, website: 'spam' }).honeypot, true);
});
test('rejects malformed input', () => {
  assert.ok(validateContact(null).error);
  assert.ok(validateContact([]).error);
});
