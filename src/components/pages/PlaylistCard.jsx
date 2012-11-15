import { Disc, Trash2 } from "lucide-react";
import { ROUND_ICON_BUTTON } from "../../helpers/touchStyles";
import { useEntrance } from "../../hooks/useEntrance";

export function PlaylistCard({ playlist, coverClass, onOpen, onDelete }) {
  const hasEntered = useEntrance();

  return (
    <li
      className={`flex items-center gap-2 rounded-3xl px-2 py-2 transition-all duration-500 ease-out hover:bg-gray-50 ${
        hasEntered ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
      }`}
    >
      <button
        onClick={onOpen}
        className="flex min-w-0 flex-1 items-center gap-4 rounded-2xl p-1 text-left transition duration-200 active:scale-[0.98]"
      >
        <span
          className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md ${coverClass}`}
        >
          <Disc size={30} />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-xl text-gray-900">{playlist.name}</span>
          <span className="mt-1 block text-gray-500">{playlist.trackIds.length} songs</span>
        </span>
      </button>

      <button
        onClick={onDelete}
        aria-label="Delete playlist"
        className={`shrink-0 text-gray-500 ${ROUND_ICON_BUTTON}`}
      >
        <Trash2 size={22} />
      </button>
    </li>
  );
}
