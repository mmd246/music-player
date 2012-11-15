import { QUICK_BOXES } from "../../constants/quickBoxes";

// The three big boxes. Each one opens its own page.
export function QuickBoxes({ subtitles, onOpen }) {
  return (
    <div className="grid grid-cols-3 gap-3 md:gap-6">
      {QUICK_BOXES.map((box) => (
        <button
          key={box.id}
          onClick={() => onOpen(box.id)}
          className={`flex h-28 flex-col justify-between rounded-3xl bg-gradient-to-br p-4 text-left text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl active:scale-95 md:h-44 md:p-6 ${box.colors}`}
        >
          {box.icon}
          <div>
            <p className="text-lg font-semibold leading-tight md:text-2xl">{box.label}</p>
            <p className="text-xs text-white/70 md:text-sm">{subtitles[box.id]}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
