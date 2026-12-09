import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { arcTransport, configuredArcTestnet } from './arc-rpc';

const walletConnectProjectId =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? '';

export const wagmiConfig = getDefaultConfig({
  appName: 'DeFi Recipes on Arc',
  projectId: walletConnectProjectId,
  chains: [configuredArcTestnet],
  transports: {
    [configuredArcTestnet.id]: arcTransport,
  },
  ssr: true,
});
