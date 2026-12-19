import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { audio, useAudio } from '../audio'
import AutoScroll from './AutoScroll'

const btn =
  'grid h-10 w-10 place-items-center rounded-full border border-champagne/40 bg-black/40 text-champagne-light backdrop-blur-md transition hover:border-champagne hover:bg-black/60'

export default function MusicPlayer() {
  const { playing, muted } = useAudio()
  return (
    <div className="fixed right-4 top-4 z-50 flex gap-2" role="group" aria-label="Playback controls">
      <AutoScroll />
      <button className={btn} onClick={audio.togglePlay} aria-label={playing ? 'Pause music' : 'Play music'} title={playing ? 'Pause' : 'Play'}>
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
      </button>
      <button className={btn} onClick={audio.toggleMute} aria-label={muted ? 'Unmute' : 'Mute'} title={muted ? 'Unmute' : 'Mute'}>
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </div>
  )
}
