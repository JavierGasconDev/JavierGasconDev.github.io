import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { transpileModule, ModuleKind, ScriptTarget } from 'typescript';

async function loadTypeScript(file) {
  const source = readFileSync(new URL(file, import.meta.url), 'utf8');
  const js = transpileModule(source, { compilerOptions: { module: ModuleKind.ESNext, target: ScriptTarget.ES2022 } }).outputText;
  return import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
}
const { orbitalAngle, orbitPosition, smoothStep } = await loadTypeScript('../src/orbit.ts');
const { bodies, words } = await loadTypeScript('../src/data.ts');

test('catalog contains the Sun and eight planets in orbital order', () => {
  assert.equal(bodies.length, 9);
  assert.equal(bodies[0].au, 0);
  for (let i = 1; i < bodies.length; i++) {
    assert.ok(bodies[i].au > bodies[i - 1].au);
    assert.ok(bodies[i].radius > 0 && bodies[i].days > 0);
    assert.equal(bodies[i].names.length, 2);
  }
  assert.deepEqual(Object.keys(words.es).sort(), Object.keys(words.en).sort());
});
test('inclination preserves the orbital radius', () => {
  for (const inclination of [0, 7, 45, 90]) {
    const p = orbitPosition(27, 1.7, inclination);
    assert.ok(Math.abs(Math.hypot(...p) - 27) < 1e-10);
  }
});
test('inner planets advance faster and camera easing stays bounded', () => {
  assert.ok(orbitalAngle(0, 1, .387) > orbitalAngle(0, 1, 30));
  assert.equal(smoothStep(-1), 0);
  assert.equal(smoothStep(2), 1);
  assert.equal(smoothStep(.5), .5);
});
