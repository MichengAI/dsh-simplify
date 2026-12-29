import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import semver from 'semver';

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const peers = manifest.peerDependencies;
const dev = manifest.devDependencies;
const host = '>=0.2.2-rc.1 <0.5.0-0';

test('宿主兼容列表支持 0.2.2-rc.1 起至 0.4.x 代际范围，开发依赖对齐 0.4.0-rc.2', () => {
  assert.equal(manifest.engines?.dsh, host);
  for (const name of ['@deepseek-ai/dsh-commands', '@deepseek-ai/dsh-llm', '@deepseek-ai/dsh-subprocess', '@deepseek-ai/dsh-client-ui-commands', '@deepseek-ai/dsh-client-ui-primitives']) {
    assert.equal(peers[name], host);
  }
  for (const v of ['0.2.2-rc.1', '0.2.2-rc.5', '0.2.2', '0.2.3-alpha.4', '0.2.3', '0.3.0-alpha.1', '0.3.0-rc.1', '0.3.0-rc.2', '0.3.0-rc.3', '0.3.0-rc.4', '0.3.0-rc.5', '0.3.0', '0.3.9', '0.4.0-alpha.1', '0.4.0-alpha.2', '0.4.0-rc.1', '0.4.0-rc.2', '0.4.0', '0.4.9']) {
    assert.ok(semver.satisfies(v, host, { includePrerelease: true }));
  }
  for (const v of ['0.1.0-rc.8', '0.1.6-alpha.1', '0.1.7-alpha.1', '0.1.7-rc.2', '0.2.0-rc.1', '0.2.0-rc.2', '0.2.1-rc.1', '0.2.1-rc.5', '0.2.2-alpha.1', '0.5.0-alpha.1', '0.5.0']) {
    assert.equal(semver.satisfies(v, host, { includePrerelease: true }), false);
  }
  const dshDevDeps = Object.keys(dev).filter(name => name.startsWith('@deepseek-ai/dsh-'));
  assert.ok(dshDevDeps.length >= 6);
  for (const name of dshDevDeps) {
    assert.equal(dev[name], '0.4.0-rc.2');
  }
  assert.equal(dev['@deepseek-ai/cordis'], '4.3.0');
  assert.equal(peers['@deepseek-ai/cordis'], '>=4.1.0 <5');
  assert.ok(semver.satisfies('4.3.0', peers['@deepseek-ai/cordis'], { includePrerelease: true }));
});
