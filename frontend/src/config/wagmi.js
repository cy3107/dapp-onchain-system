import { createConfig, http } from 'wagmi'
import { mainnet, sepolia, lineaMainnet } from 'wagmi/chains'
import { injected, walletConnect } from 'wagmi/connectors'

// Custom chain for Hoodl if needed
const hoodl = {
  id: 13371337, // Replace with actual chain ID
  name: 'Hoodl',
  nativeCurrency: {
    decimals: 18,
    name: 'ETH',
    symbol: 'ETH',
  },
  rpcUrls: {
    default: {
      http: [`https://hoodl.infura.io/v3/${import.meta.env.VITE_INFURA_API_KEY}`],
    },
    public: {
      http: [`https://hoodl.infura.io/v3/${import.meta.env.VITE_INFURA_API_KEY}`],
    },
  },
  blockExplorers: {
    default: { name: 'Hoodl Explorer', url: 'https://explorer.hoodl.network' },
  },
}

export const wagmiConfig = createConfig({
  chains: [mainnet, sepolia, lineaMainnet],
  connectors: [
    injected(),
    walletConnect({ 
      projectId: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID || 'YOUR_PROJECT_ID'
    }),
  ],
  transports: {
    [mainnet.id]: http(`https://mainnet.infura.io/v3/${import.meta.env.VITE_INFURA_API_KEY}`),
    [sepolia.id]: http(`https://sepolia.infura.io/v3/${import.meta.env.VITE_INFURA_API_KEY}`),
    [lineaMainnet.id]: http(`https://linea-mainnet.infura.io/v3/${import.meta.env.VITE_INFURA_API_KEY}`),
  },
})