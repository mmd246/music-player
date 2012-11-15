import { Check } from "lucide-react";
import { PLAYER_STYLES } from "../../constants/playerStyles";

export function PlayerStylesPanel({ selectedId, onSelect }) {
  return (
    <div>
      <p className="mb-4 text-gray-500">Pick a color for the player bar at the bottom.</p>
      <div className="grid grid-cols-2 gap-3">
        {PLAYER_STYLES.map((style) => (
          <button
            key={style.id}
            onClick={() => onSelect(style.id)}
            className={`flex h-20 items-center justify-between rounded-full px-6 text-lg font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:scale-95 ${style.color} ${
              selectedId === style.id ? "ring-4 ring-gray-900/10 ring-offset-2" : ""
            }`}
          >
            {style.label}
            {selectedId === style.id && <Check size={22} />}
          </button>
        ))}
      </div>
    </div>
  );
}
