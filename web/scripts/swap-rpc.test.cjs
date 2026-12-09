const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const { ArcTestnet } = require('@circle-fin/app-kit/chains');

// Run the browser adapter with the installed SDK on all supported Node versions.
require.extensions['.ts'] = (module, filename) => {
  const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  module._compile(outputText, filename);
};

test('swap gas estimation falls back to the current Arc RPC when the configured primary is down', async (t) => {
  process.env.NEXT_PUBLIC_ARC_RPC_URL = 'https://primary.example';
  process.env.NEXT_PUBLIC_ARC_RPC_FALLBACK_URLS = 'https://rpc.testnet.arc.network/';
  const requests = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    const { id, method } = JSON.parse(options.body);
    const host = new URL(url).hostname;
    requests.push([host, method]);
    if (host === 'primary.example') throw new TypeError('Failed to fetch');
    return Response.json({ jsonrpc: '2.0', id, result: '0x123' });
  });

  const { getBrowserAdapter } = require('../src/lib/appkit/adapter.ts');
  const connector = { getProvider: async () => ({ request: () => assert.fail('Unexpected wallet request') }) };
  const adapter = await getBrowserAdapter(connector, ArcTestnet.chain);
  assert.equal(await adapter.fetchGasPrice(ArcTestnet), 0x123n);
  assert.deepEqual(requests, [
    ['primary.example', 'eth_gasPrice'],
    ['rpc.testnet.arc.io', 'eth_gasPrice'],
  ]);
});
