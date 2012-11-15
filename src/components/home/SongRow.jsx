import { Check, Heart, MoreVertical, Music, Smartphone, Trash2 } from "lucide-react";
import { ROUND_ICON_BUTTON } from "../../helpers/touchStyles";
import { useEntrance } from "../../hooks/useEntrance";
import { FadeIn } from "../common/FadeIn";

export function SongRow({
  track, isCurrent, isFavorite, isSelectMode, isSelected, isMenuOpen,
  onTap, onToggleMenu, onToggleFavorite, onRemove,
}) {
  const hasEntered = useEntrance();

  return (
    <li
      className={`relative flex items-center gap-2 rounded-3xl px-2 py-2 transition-all duration-500 ease-out hover:bg-gray-50 ${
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
            className={`block truncate text-xl transition-colors duration-300 ${isCurrent ? "font-semibold text-red-500" : "text-gray-900"}`}
          >
            {track.title}
          </span>
          <span className="mt-1 flex items-center gap-2 text-gray-500">
            <Smartphone size={15} className="shrink-0" />
            <span className="truncate">{track.artist} | Unknown album</span>
          </span>
        </span>
      </button>

      {isSelectMode ? (
        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
            isSelected ? "scale-110 border-gray-900 bg-gray-900 text-white" : "border-gray-300"
          }`}
        >
          {isSelected && <Check size={16} />}
        </span>
      ) : (
        <button
          onClick={onToggleMenu}
          aria-label="More options"
          className={`shrink-0 text-gray-500 ${ROUND_ICON_BUTTON}`}
        >
          <MoreVertical size={24} />
        </button>
      )}

      {isMenuOpen && (
        <FadeIn
          from="-translate-y-2"
          className="absolute right-2 top-14 z-20 w-48 overflow-hidden rounded-2xl bg-white py-1 shadow-2xl ring-1 ring-black/5"
        >
          <button
            onClick={onToggleFavorite}
            className="flex w-full items-center gap-3 px-4 py-3 transition-colors duration-200 hover:bg-gray-50"
          >
            <Heart size={18} className={isFavorite ? "fill-red-500 text-red-500" : ""} />
            {isFavorite ? "Remove favorite" : "Add to favorites"}
          </button>
          <button
            onClick={onRemove}
            className="flex w-full items-center gap-3 px-4 py-3 text-red-500 transition-colors duration-200 hover:bg-gray-50"
          >
            <Trash2 size={18} />
            Remove from list
          </button>
        </FadeIn>
      )}
    </li>
  );
}
