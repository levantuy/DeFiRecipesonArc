import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import ts from 'typescript';

const source = readFileSync(new URL('../src/lib/sessionDelegation.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext } });
const { planSessionDelegation, serializeDelegationExpiry } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
const now = 1_800_000_000n;
const limit = 500_000_000n;
const active = { exists: true, revoked: false, validUntil: now + 3600n, maxUsdcSpendLimit: limit, currentUsdcSpent: 490_000_000n };

test('preserves normal ISO dates and the exact Unix seconds for a uint64 expiry outside the calendar range', () => {
  assert.equal(serializeDelegationExpiry(now), new Date(Number(now) * 1000).toISOString());
  assert.equal(serializeDelegationExpiry((1n << 64n) - 1n), '18446744073709551615');
});

test('an active matching permission with 10 USDC left keeps its on-chain expiry', () => {
  assert.deepEqual(planSessionDelegation(active, limit, now), { reuse: true, validUntil: active.validUntil });
});

test('a missing, revoked, expired, exhausted, or differently capped permission needs a 30-day registration', () => {
  for (const change of [{ exists: false }, { revoked: true }, { validUntil: now }, { currentUsdcSpent: 490_000_001n }, { maxUsdcSpendLimit: limit + 1n }]) {
    assert.deepEqual(planSessionDelegation({ ...active, ...change }, limit, now), { reuse: false, validUntil: now + 30n * 86400n });
  }
});
