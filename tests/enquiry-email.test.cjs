const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const ts = require('typescript');

// Load the real sender with browser environment and SDK calls substituted.
// No requests or real emails are sent by these tests.
function sender({ failAt = 0, autoReplyId = 'reply-template' } = {}) {
  const requests = [], delays = [];
  const env = { VITE_EMAILJS_SERVICE_ID: 'service-test', VITE_EMAILJS_TEMPLATE_ID: 'team-template', VITE_EMAILJS_PUBLIC_KEY: 'public-test', VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID: autoReplyId };
  const source = readFileSync('src/lib/enquiry-email.ts', 'utf8').replaceAll('import.meta.env', JSON.stringify(env));
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  const module = { exports: {} };
  const send = async (...args) => { requests.push(args); if (requests.length === failAt) throw { status: 500 }; return { status: 200 }; };
  new Function('require', 'module', 'exports', 'setTimeout', js)(name => {
    if (name === '@emailjs/browser') return { default: { send } };
    if (name.includes('demo-enquiry')) return { buildEnquiryBody: () => '' };
    throw new Error(`Unexpected import: ${name}`);
  }, module, module.exports, (callback, ms) => { delays.push(ms); callback(); });
  return { ...module.exports, requests, delays };
}
const params = { from_name: 'Jane Doe', from_email: 'jane@example.com', newsletter: 'No — not opted in', message: 'Please show us dealer inventory.', reply_to: 'jane@example.com' };

test('sends team enquiry then visitor confirmation with matching template fields', async () => {
  const api = sender();
  assert.deepEqual(await api.sendEnquiry(params), { autoReplySent: true });
  assert.deepEqual(api.delays, [1100]);
  assert.equal(api.requests.length, 2);
  assert.equal(api.requests[0][1], 'team-template');
  assert.equal(api.requests[1][1], 'reply-template');
  assert.deepEqual(api.requests[0][2], params);
  assert.equal(api.requests[1][2].to_email, params.from_email);
  assert.equal(api.requests[1][2].to_name, params.from_name);
  assert.equal(api.requests[1][2].from_name, params.from_name);
  assert.equal(api.requests[1][2].message, params.message);
  assert.equal(api.requests[1][2].reply_to, 'info@dealerconnect.in');
});
test('a failed team enquiry never sends a misleading confirmation', async () => {
  const api = sender({ failAt: 1 });
  await assert.rejects(api.sendEnquiry(params));
  assert.equal(api.requests.length, 1);
});
test('a failed confirmation preserves primary success without duplicate sends', async () => {
  const api = sender({ failAt: 2 });
  assert.deepEqual(await api.sendEnquiry(params), { autoReplySent: false });
  assert.equal(api.requests.length, 2);
});
test('missing or duplicate reply template never repeats the team notification', async () => {
  for (const autoReplyId of ['', 'team-template']) {
    const api = sender({ autoReplyId });
    assert.deepEqual(await api.sendEnquiry(params), { autoReplySent: false });
    assert.equal(api.requests.length, 1);
  }
});
