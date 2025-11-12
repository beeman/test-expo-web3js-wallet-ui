import { useQuery } from '@tanstack/react-query'
import { useSolana } from '@/components/solana-provider'
import { Network } from '@/features/network/network'

export function useNetworkGetGenesisHash({ network }: { network: Network }) {
  const { connection } = useSolana()
  return useQuery({
    queryKey: ['getGenesisHash', network.id],
    queryFn: () => connection.getGenesisHash(),
  })
}
