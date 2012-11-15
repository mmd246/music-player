import { Music, Pause, Play, SkipForward } from "lucide-react";
import { PRESSABLE } from "../../helpers/touchStyles";

export function BottomPlayer({ player, styleClass, onShuffle }) {
  const { current, isPlaying, position, duration, tracks } = player;
  const hasTracks = tracks.length > 0;

  return (
    <div className="fixed bottom-4 left-0 right-0 z-30 px-4">
      <div
        className={`mx-auto flex h-16 max-w-3xl items-center gap-3 rounded-full pr-4 text-white shadow-2xl transition-colors duration-500 ${styleClass}`}
      >
        {/* Spinning vinyl */}
        <span
          className={`-ml-1 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gray-900 ring-4 ring-white/40 ${
            isPlaying ? "animate-spin" : ""
          }`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-orange-300">
            <Music size={16} />
          </span>
        </span>

        {/* Title + progress, or the shuffle prompt */}
        {current ? (
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-medium">{current.title}</p>
            <input
              type="range"
              min={0}
              max={duration || 1}
              value={position}
              onChange={(e) => player.seek(Number(e.target.value))}
              aria-label="Seek"
              className="block h-1 w-full accent-white"
            />
          </div>
        ) : (
          <button
            onClick={onShuffle}
            disabled={!hasTracks}
            className={`flex-1 text-left text-xl font-medium disabled:opacity-80 ${PRESSABLE}`}
          >
            {hasTracks ? "Tap to shuffle" : "Add songs to start"}
          </button>
        )}

        <button
          onClick={player.togglePlay}
          disabled={!current}
          aria-label="Play or pause"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white/80 transition duration-200 hover:bg-white/20 active:scale-90 disabled:opacity-60"
        >
          {isPlaying ? <Pause size={20} className="fill-white" /> : <Play size={20} className="fill-white" />}
        </button>
        <button
          onClick={() => player.skipNext()}
          disabled={!hasTracks}
          aria-label="Next song"
          className="shrink-0 transition duration-200 hover:scale-110 active:scale-90 disabled:opacity-60"
        >
          <SkipForward size={26} className="fill-white" />
        </button>
      </div>
    </div>
  );
}
