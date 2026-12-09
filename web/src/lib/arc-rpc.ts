import { fallback, http } from 'viem';
import { arcTestnet } from 'viem/chains';

const circleRpcUrl = 'https://rpc.testnet.arc.io';

function configuredUrls(value: string | undefined): string[] {
  return (value ?? '').split(',').map((entry) => entry.trim()).filter(Boolean)
    // Older .env files list Circle's retired hostname as a primary or backup.
    .map((url) => url.replace(/^https:\/\/rpc\.testnet\.arc\.network\/?$/i, circleRpcUrl));
}

const rpcUrls = Array.from(new Set([
  ...configuredUrls(process.env.NEXT_PUBLIC_ARC_RPC_URL),
  ...configuredUrls(process.env.NEXT_PUBLIC_ARC_RPC_FALLBACK_URLS),
  circleRpcUrl,
  'https://rpc.quicknode.testnet.arc.io',
  'https://rpc.blockdaemon.testnet.arc.io',
]));

export const configuredArcTestnet = {
  ...arcTestnet,
  rpcUrls: {
    default: { http: rpcUrls },
    public: { http: rpcUrls },
  },
};

export const arcTransport = fallback(rpcUrls.map((url) => http(url, { timeout: 10_000 })));
