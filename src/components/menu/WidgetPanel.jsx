import { Music, Pause, Play, SkipForward } from "lucide-react";

// A web page can't put a widget on a phone's home screen,
// so this shows what the widget would look like.
export function WidgetPanel({ player, styleClass }) {
  const { current, isPlaying } = player;

  return (
    <div>
      <p className="mb-4 text-gray-500">
        Home screen widgets can only be added on an Android home screen. This is a live preview of how it would look.
      </p>
      <div className={`flex items-center gap-4 rounded-3xl p-4 text-white ${styleClass}`}>
        <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/25">
          <Music size={28} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-semibold">{current ? current.title : "Nothing playing"}</p>
          <p className="truncate text-white/80">{current ? current.artist : "Tap play to start"}</p>
        </div>
        <button
          onClick={current ? player.togglePlay : player.shuffleAll}
          aria-label="Play or pause"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white/80"
        >
          {isPlaying ? <Pause size={20} className="fill-white" /> : <Play size={20} className="fill-white" />}
        </button>
        <button onClick={() => player.skipNext()} aria-label="Next song" className="shrink-0">
          <SkipForward size={26} className="fill-white" />
        </button>
      </div>
    </div>
  );
}
