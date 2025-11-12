import { useQuery } from '@tanstack/react-query'
import { useSolana } from '@/components/solana-provider'
import { Network } from '@/features/network/network'

export function useNetworkGetVersion({ network }: { network: Network }) {
  const { connection } = useSolana()
  return useQuery({
    queryKey: ['getVersion', network.id],
    queryFn: () =>
      connection.getVersion().then((version) => ({
        core: version['solana-core'],
        features: version['feature-set'],
      })),
  })
}
