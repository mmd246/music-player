import {
  Heart, Music, Pause, Play, Shuffle, SkipForward, Volume2, VolumeX,
} from "lucide-react";
import { formatTime } from "../../helpers/formatTime";
import { ROUND_ICON_BUTTON } from "../../helpers/touchStyles";

export function DesktopPlayerBar({ player, styleClass, onShuffle }) {
  const { current, isPlaying, position, duration, volume, tracks, isShuffleOn } = player;
  const hasTracks = tracks.length > 0;
  const isFavorite = current ? player.favoriteIds.includes(current.id) : false;
  const VolumeIcon = volume === 0 ? VolumeX : Volume2;

  return (
    <footer
      className={`flex h-24 shrink-0 items-center gap-6 px-8 text-white shadow-2xl transition-colors duration-500 ${styleClass}`}
    >
      {/* Left: the song that is playing */}
      <div className="flex w-1/4 min-w-0 items-center gap-4">
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-900 ring-4 ring-white/40 ${
            isPlaying ? "animate-spin" : ""
          }`}
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-orange-300">
            <Music size={14} />
          </span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-semibold">
            {current ? current.title : "Nothing playing"}
          </p>
          <p className="truncate text-white/80">
            {current
              ? current.artist
              : hasTracks
              ? "Pick a song or press shuffle"
              : "Add songs to start"}
          </p>
        </div>
        {current && (
          <button
            onClick={() => player.toggleFavorite(current.id)}
            aria-label="Favorite"
            className={ROUND_ICON_BUTTON + " shrink-0 hover:bg-white/20"}
          >
            <Heart size={22} className={isFavorite ? "fill-white" : ""} />
          </button>
        )}
      </div>

      {/* Middle: controls and progress */}
      <div className="flex flex-1 flex-col items-center gap-1">
        <div className="flex items-center gap-6">
          <button
            onClick={onShuffle}
            disabled={!hasTracks}
            aria-label="Shuffle"
            className={`transition duration-200 hover:scale-110 active:scale-90 disabled:opacity-40 ${
              isShuffleOn ? "" : "opacity-60"
            }`}
          >
            <Shuffle size={22} />
          </button>
          <button
            onClick={current ? player.togglePlay : onShuffle}
            disabled={!hasTracks}
            aria-label="Play or pause"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-900 shadow-md transition duration-200 hover:scale-105 active:scale-90 disabled:opacity-50"
          >
            {isPlaying ? (
              <Pause size={22} className="fill-gray-900" />
            ) : (
              <Play size={22} className="fill-gray-900" />
            )}
          </button>
          <button
            onClick={() => player.skipNext()}
            disabled={!hasTracks}
            aria-label="Next song"
            className="transition duration-200 hover:scale-110 active:scale-90 disabled:opacity-40"
          >
            <SkipForward size={24} className="fill-white" />
          </button>
        </div>

        <div className="flex w-full max-w-xl items-center gap-3 text-sm">
          <span className="w-10 text-right">{formatTime(position)}</span>
          <input
            type="range"
            min={0}
            max={duration || 1}
            value={position}
            onChange={(e) => player.seek(Number(e.target.value))}
            disabled={!current}
            aria-label="Seek"
            className="h-1 flex-1 accent-white"
          />
          <span className="w-10">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right: volume */}
      <div className="flex w-1/4 items-center justify-end gap-3">
        <button
          onClick={() => player.changeVolume(volume === 0 ? 1 : 0)}
          aria-label="Mute"
          className={ROUND_ICON_BUTTON + " hover:bg-white/20"}
        >
          <VolumeIcon size={22} />
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => player.changeVolume(Number(e.target.value))}
          aria-label="Volume"
          className="h-1 w-32 accent-white"
        />
      </div>
    </footer>
  );
}
