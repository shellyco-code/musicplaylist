"use client"

import { useState } from "react"
import { useAccount } from "wagmi"
import { useSongContract } from "@/hooks/useContract"

const SampleIntegration = () => {
const { isConnected } = useAccount()
const [title, setTitle] = useState("")
const [artist, setArtist] = useState("")
const [playIndex, setPlayIndex] = useState("")

const { data, actions, state } = useSongContract()

const handleAddSong = async () => {
if (!title || !artist) return
try {
await actions.addSong(title, artist)
setTitle("")
setArtist("")
} catch (err) {
console.error("Error:", err)
}
}

const handlePlaySong = async () => {
const index = Number(playIndex || 0)
try {
await actions.playSong(index)
setPlayIndex("")
} catch (err) {
console.error("Error:", err)
}
}

if (!isConnected) {
return ( <div className="min-h-screen bg-background flex items-center justify-center p-4"> <div className="max-w-md w-full"> <h2 className="text-2xl font-bold text-foreground mb-3">Song Contract</h2> <p className="text-muted-foreground">Please connect your wallet to interact with the contract.</p> </div> </div>
)
}

return ( <div className="min-h-screen bg-background p-4 md:p-8"> <div className="max-w-2xl mx-auto"> <div className="mb-8"> <h1 className="text-3xl font-bold text-foreground">Song Contract</h1> <p className="text-muted-foreground text-sm mt-1">Manage your playlist</p> </div>

```
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Song Title</label>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Artist</label>
        <input
          type="text"
          placeholder="Artist"
          value={artist}
          onChange={(e) => setArtist(e.target.value)}
          className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
      </div>
      <button
        onClick={handleAddSong}
        disabled={state.isLoading || state.isPending}
        className="w-full px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
      >
        {state.isLoading || state.isPending ? "Adding Song..." : "Add Song"}
      </button>

      <div className="mt-6">
        <label className="block text-sm font-medium text-foreground mb-1">Play Song Index</label>
        <input
          type="number"
          placeholder="0"
          value={playIndex}
          onChange={(e) => setPlayIndex(e.target.value)}
          className="w-full px-4 py-2 bg-card border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
        />
        <button
          onClick={handlePlaySong}
          disabled={state.isLoading || state.isPending}
          className="mt-2 w-full px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
        >
          {state.isLoading || state.isPending ? "Playing..." : "Play Song"}
        </button>
      </div>
    </div>
  </div>
</div>


)
}

export default SampleIntegration


