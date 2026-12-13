// Smoke test: render the example resume with the theme and check the output looks sane.
const assert = require('assert');
const theme = require('..');
const resume = require('../examples/example-resume.json');

const html = theme.render(resume);

assert.ok(html.startsWith('<!DOCTYPE html>') || html.includes('<html'), 'output is not an HTML document');
assert.ok(html.includes(resume.basics.name), 'basics.name missing from output');
assert.ok(!/https:\/\/[a-z][a-z0-9+.-]*:\/\//i.test(html), 'a URL scheme was doubled');
for (const job of resume.work || []) {
  assert.ok(html.includes(job.name || job.company), `work entry ${job.name || job.company} missing`);
}

console.log(`render ok (${html.length} bytes)`);
