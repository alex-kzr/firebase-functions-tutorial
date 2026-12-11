const { test } = require('node:test');
const assert = require('node:assert/strict');

process.env.GCLOUD_PROJECT = 'firebase-tutorial-test';
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const functions = require('../index');

test('creates and removes user documents on auth events', async (t) => {
    const db = getFirestore();
    const set = t.mock.fn(async () => {});
    const remove = t.mock.fn(async () => {});
    const doc = t.mock.fn(() => ({ set, delete: remove }));
    t.mock.method(db, 'collection', () => ({ doc }));
    await functions.newUserSignup.run({ uid: 'u1', email: 'u@example.com' }, {});
    assert.deepEqual(set.mock.calls[0].arguments[0], { email: 'u@example.com', upvotedOn: [] });
    await functions.userDeleted.run({ uid: 'u1' }, {});
    assert.equal(remove.mock.callCount(), 1);
    assert.equal(doc.mock.calls[0].arguments[0], 'u1');
});

test('requires authentication and checks request length', async () => {
    await assert.rejects(async () => functions.addRequest.run({ text: 'hello' }, {}), { code: 'unauthenticated' });
    await assert.rejects(async () => functions.addRequest.run({ text: 'x'.repeat(31) }, { auth: { uid: 'u1' } }), { code: 'invalid-argument' });
});

test('adds a request for an authenticated user', async (t) => {
    const add = t.mock.fn(async () => ({}));
    t.mock.method(getFirestore(), 'collection', () => ({ add }));
    const result = await functions.addRequest.run({ text: 'New tutorial' }, { auth: { uid: 'u1' } });
    assert.equal(result, 'new request added');
    assert.deepEqual(add.mock.calls[0].arguments[0], { text: 'New tutorial', upvotes: 0 });
});

test('records a vote and increments the request count', async (t) => {
    const userUpdate = t.mock.fn(async () => {});
    const requestUpdate = t.mock.fn(async () => {});
    const user = { get: async () => ({ data: () => ({ upvotedOn: [] }) }), update: userUpdate };
    const request = { update: requestUpdate };
    t.mock.method(getFirestore(), 'collection', (name) => ({ doc: () => name === 'users' ? user : request }));
    await functions.upvote.run({ id: 'r1' }, { auth: { uid: 'u1' } });
    assert.deepEqual(userUpdate.mock.calls[0].arguments[0], { upvotedOn: ['r1'] });
    assert.ok(requestUpdate.mock.calls[0].arguments[0].upvotes.isEqual(FieldValue.increment(1)));
});

test('logs new requests and users', async (t) => {
    const add = t.mock.fn(async () => ({}));
    t.mock.method(getFirestore(), 'collection', () => ({ add }));
    await functions.logActivities.run({ data: () => ({}) }, { params: { collection: 'requests', id: 'r1' } });
    assert.deepEqual(add.mock.calls[0].arguments[0], { text: 'a new tutorial request was added', id: 'r1' });
});
