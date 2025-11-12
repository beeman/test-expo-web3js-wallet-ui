import { createContext, ReactNode, useContext, useMemo, useState } from 'react'
import { Network } from './network'

export interface NetworkProviderContext {
  getExplorerUrl(path: string): string
  networks: Network[]
  selectedNetwork: Network
  setSelectedNetwork: (network: Network) => void
}

const Context = createContext<NetworkProviderContext>({} as NetworkProviderContext)

export function NetworkProvider({ children, networks }: { children: ReactNode; networks: Network[] }) {
  const [selectedNetwork, setSelectedNetwork] = useState<Network>(networks[0])
  const value: NetworkProviderContext = useMemo(
    () => ({
      selectedNetwork,
      networks: [...networks].sort((a, b) => a.label.localeCompare(b.label)),
      setSelectedNetwork: (network: Network) => setSelectedNetwork(network),
      getExplorerUrl: (path: string) => `https://explorer.solana.com/${path}${getExplorerUrlParam(selectedNetwork)}`,
    }),
    [networks, selectedNetwork, setSelectedNetwork],
  )
  return <Context.Provider value={value}>{children}</Context.Provider>
}

export function useNetwork() {
  return useContext(Context)
}

function getExplorerUrlParam(network: Network): string {
  switch (network.id) {
    case 'solana:devnet':
      return `?cluster=devnet`
    case 'solana:testnet':
      return `?cluster=testnet`
    case 'solana:localnet':
      return `?cluster=custom&customUrl=${encodeURIComponent(network.url)}`
    default:
      return ''
  }
}
