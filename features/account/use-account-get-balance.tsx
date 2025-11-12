import { PublicKey } from '@solana/web3.js'
import { useQuery } from '@tanstack/react-query'
import { useSolana } from '@/components/solana-provider'

export function useAccountGetBalance({ publicKey }: { publicKey: PublicKey }) {
  const { connection, network } = useSolana()
  return useQuery({
    queryKey: ['getBalance', network.id, publicKey.toString()],
    queryFn: () => connection.getBalance(publicKey),
  })
}
