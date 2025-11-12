import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PropsWithChildren } from 'react'
import { NetworkProvider } from '@/features/network/network-provider'
import { SolanaProvider } from './solana-provider'
import { AppIdentity } from '@wallet-ui/react-native-web3js'
import { Network } from '@/features/network/network'
import { clusterApiUrl } from '@solana/web3.js'

const queryClient = new QueryClient()
const identity: AppIdentity = {
  name: 'test-expo-web3js-wallet-ui',
  uri: 'https://expo-web3js.wallet-ui.dev',
}
const networks: Network[] = [
  {
    id: 'solana:devnet',
    label: 'Devnet',
    url: clusterApiUrl('devnet'),
  },
  {
    id: 'solana:testnet',
    label: 'Testnet',
    url: clusterApiUrl('testnet'),
  },
]

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <NetworkProvider networks={networks}>
        <SolanaProvider identity={identity}>{children}</SolanaProvider>
      </NetworkProvider>
    </QueryClientProvider>
  )
}
