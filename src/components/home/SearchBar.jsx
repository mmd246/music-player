import { Mic, Search, SlidersHorizontal } from "lucide-react";
import { ROUND_ICON_BUTTON } from "../../helpers/touchStyles";
import { useVoiceSearch } from "../../hooks/useVoiceSearch";

export function SearchBar({ query, onQueryChange, onOpenMenu }) {
  const voice = useVoiceSearch(onQueryChange);

  return (
    <div className="flex items-center gap-3 py-4">
      {onOpenMenu && (
        <button
          onClick={onOpenMenu}
          aria-label="Open menu"
          className={`${ROUND_ICON_BUTTON} text-gray-900`}
        >
          <SlidersHorizontal size={26} />
        </button>
      )}

      <div className="flex flex-1 items-center gap-3 rounded-full bg-gray-100 px-5 py-3 transition-all duration-300 focus-within:bg-white focus-within:shadow-lg focus-within:ring-2 focus-within:ring-red-200">
        <Search size={22} className="shrink-0 text-gray-500" />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search songs, playlists, and artists"
          className="w-full min-w-0 bg-transparent text-base outline-none placeholder:text-gray-400"
        />
        {voice.isSupported && (
          <button
            onClick={voice.start}
            aria-label="Voice search"
            className="shrink-0 text-gray-500 transition duration-200 hover:text-red-500 active:scale-90"
          >
            <Mic size={22} />
          </button>
        )}
      </div>
    </div>
  );
}
