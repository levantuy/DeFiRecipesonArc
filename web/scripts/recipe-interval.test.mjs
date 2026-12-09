import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../src/lib/intervalConfig.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { formatRecipeInterval } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

test('displays recipe defaults in days and preserves custom intervals in both languages', () => {
  assert.equal(formatRecipeInterval(168, 'en'), '7 days');
  assert.equal(formatRecipeInterval(24, 'en'), '1 day');
  assert.equal(formatRecipeInterval(25, 'en'), '25 hours');
  assert.equal(formatRecipeInterval(168, 'vi'), '7 ngày');
  assert.equal(formatRecipeInterval(25, 'vi'), '25 giờ');
});

test('formats the span between scheduled purchases without rounding partial days or large hour counts', () => {
  assert.equal(formatRecipeInterval(1n, 'en'), '1 hour');
  assert.equal(formatRecipeInterval(0n, 'vi'), '0 giờ');
  assert.equal(formatRecipeInterval(216n, 'vi'), '9 ngày');
  assert.equal(formatRecipeInterval(9007199254740993n, 'en'), '9,007,199,254,740,993 hours');
});
