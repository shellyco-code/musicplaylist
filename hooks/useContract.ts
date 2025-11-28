

import { useState, useEffect } from "react"
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi"
import { parseEther, formatEther } from "viem"
import { contractABI, contractAddress } from "@/lib/contract"

export interface SongData {
title: string
artist: string
}

export interface ContractData {
songCount: number
playlist: SongData[]
}

export interface ContractState {
isLoading: boolean
isPending: boolean
isConfirming: boolean
isConfirmed: boolean
hash: `0x${string}` | undefined
error: Error | null
}

export interface ContractActions {
addSong: (title: string, artist: string) => Promise<void>
playSong: (index: number) => Promise<void>
}

export const useSongContract = () => {
const { address } = useAccount()
const [isLoading, setIsLoading] = useState(false)
const [playlist, setPlaylist] = useState<SongData[]>([])

const { data: songCount, refetch: refetchSongCount } = useReadContract({
address: contractAddress,
abi: contractABI,
functionName: "getSongCount",
})

const { writeContractAsync, data: hash, error, isPending } = useWriteContract()
const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({ hash })

useEffect(() => {
if (isConfirmed) {
refetchSongCount()
}
}, [isConfirmed, refetchSongCount])

const addSong = async (title: string, artist: string) => {
if (!title || !artist) return


try {
  setIsLoading(true)
  await writeContractAsync({
    address: contractAddress,
    abi: contractABI,
    functionName: "addSong",
    args: [title, artist],
  })
} catch (err) {
  console.error("Error adding song:", err)
  throw err
} finally {
  setIsLoading(false)
}


}

const playSong = async (index: number) => {
try {
setIsLoading(true)
await writeContractAsync({
address: contractAddress,
abi: contractABI,
functionName: "playSong",
args: [BigInt(index)],
})
} catch (err) {
console.error("Error playing song:", err)
throw err
} finally {
setIsLoading(false)
}
}

const data: ContractData = {
songCount: songCount ? Number(songCount as bigint) : 0,
playlist,
}

const actions: ContractActions = {
addSong,
playSong,
}

const state: ContractState = {
isLoading: isLoading || isPending || isConfirming,
isPending,
isConfirming,
isConfirmed,
hash,
error,
}

return { data, actions, state }
}