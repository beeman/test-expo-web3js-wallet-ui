import { Connection } from '@solana/web3.js'
import React, { createContext, type ReactNode, useContext, useMemo } from 'react'
import { useNetwork } from '@/features/network/network-provider'
import { Network } from '@/features/network/network'
import { AppIdentity, useWalletUi } from '@wallet-ui/react-native-web3js'

export interface SolanaProviderState {
  connection: Connection
  identity: AppIdentity
  network: Network
}

const ConnectionContext = createContext<SolanaProviderState>({} as SolanaProviderState)
export function SolanaProvider({ children, identity }: { children: ReactNode; identity: AppIdentity }) {
  const { selectedNetwork: network } = useNetwork()
  const connection = useMemo(() => new Connection(network.url, { commitment: 'confirmed' }), [network.url])
  const value = useMemo(() => ({ connection, identity, network }), [connection, identity, network])

  return <ConnectionContext.Provider value={value}>{children}</ConnectionContext.Provider>
}

export function useSolana() {
  const ctx = useContext(ConnectionContext)
  const walletUi = useWalletUi({
    identity: ctx.identity,
    cluster: ctx.network,
  })
  return {
    ...ctx,
    ...walletUi,
  }
}
