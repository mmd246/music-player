import { Music } from "lucide-react";
import { ROUND_ICON_BUTTON } from "../../helpers/touchStyles";
import { useEntrance } from "../../hooks/useEntrance";

// A song row with one action button on the right (heart, remove, add...).
export function PageSongRow({
  track, isCurrent, isPlaying,
  actionIcon: ActionIcon, actionLabel, iconClass = "", onTap, onAction,
}) {
  const hasEntered = useEntrance();

  return (
    <li
      className={`flex items-center gap-2 rounded-3xl px-2 py-2 transition-all duration-500 ease-out hover:bg-gray-50 ${
        hasEntered ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <button
        onClick={onTap}
        className="flex min-w-0 flex-1 items-center gap-4 rounded-2xl p-1 text-left transition duration-200 active:scale-[0.98]"
      >
        <span
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${track.cover}`}
        >
          <Music size={30} />
        </span>
        <span className="min-w-0">
          <span
            className={`block truncate text-xl transition-colors duration-300 ${
              isCurrent ? "font-semibold text-red-500" : "text-gray-900"
            }`}
          >
            {track.title}
          </span>
          <span className="mt-1 block truncate text-gray-500">
            {isCurrent && isPlaying ? "Playing now" : track.artist}
          </span>
        </span>
      </button>

      <button
        onClick={onAction}
        aria-label={actionLabel}
        className={`shrink-0 text-gray-500 ${ROUND_ICON_BUTTON}`}
      >
        <ActionIcon size={22} className={iconClass} />
      </button>
    </li>
  );
}
