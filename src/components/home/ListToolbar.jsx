import { ArrowDownUp, ListChecks, Play, Plus, Trash2, X } from "lucide-react";
import { PRESSABLE, ROUND_ICON_BUTTON } from "../../helpers/touchStyles";
import { AddSongsButton } from "../common/AddSongsButton";

export function ListToolbar({
  isSelectMode, selectedCount, isSorted,
  onShuffle, onToggleSort, onToggleSelectMode, onDelete, onAddFiles,
}) {
  if (isSelectMode) {
    return (
      <div className="flex items-center justify-between py-4">
        <p className="text-xl font-semibold">{selectedCount} selected</p>
        <div className="flex items-center gap-2">
          <button
            onClick={onDelete}
            disabled={selectedCount === 0}
            className={`flex items-center gap-2 rounded-full bg-red-500 px-5 py-2 font-medium text-white shadow-md disabled:opacity-40 ${PRESSABLE}`}
          >
            <Trash2 size={18} />
            Remove
          </button>
          <button onClick={onToggleSelectMode} aria-label="Cancel" className={ROUND_ICON_BUTTON}>
            <X size={26} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between py-4">
      <button onClick={onShuffle} className={`group flex items-center gap-3 ${PRESSABLE}`}>
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-white shadow-md transition duration-300 group-hover:scale-110 group-hover:shadow-lg">
          <Play size={24} className="fill-white" />
        </span>
        <span className="text-xl font-semibold">Shuffle playback</span>
      </button>

      <div className="flex items-center gap-1">
        <AddSongsButton onFiles={onAddFiles} className="rounded-full p-2 hover:bg-gray-100">
          <Plus size={26} />
        </AddSongsButton>
        <button onClick={onToggleSort} aria-label="Sort" className={ROUND_ICON_BUTTON}>
          <ArrowDownUp
            size={26}
            className={`transition-colors duration-300 ${isSorted ? "text-red-500" : ""}`}
          />
        </button>
        <button onClick={onToggleSelectMode} aria-label="Select songs" className={ROUND_ICON_BUTTON}>
          <ListChecks size={26} />
        </button>
      </div>
    </div>
  );
}
