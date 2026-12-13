import assert from 'node:assert/strict';
import { appendFileSync, readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
// Stable releases only: every version publishes to npm's `latest` tag.
const release = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.exec(manifest.version);

assert.equal(manifest.name, '@nanostackorg/design-system');
assert(release, `Version ${manifest.version} must be X.Y.Z`);
assert.equal(process.env.GITHUB_REF_NAME, `v${manifest.version}`);
assert.notEqual(manifest.license, 'UNLICENSED');
assert.equal(manifest.publishConfig.access, 'public');
assert.equal(manifest.publishConfig.tag, undefined, 'Releases publish to the latest tag');

appendFileSync(process.env.GITHUB_OUTPUT, `version=${manifest.version}\n`);
