import { PRESSABLE } from "../../helpers/touchStyles";

export function SettingsRow({ title, description, buttonLabel, isDanger, onClick }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-gray-100 py-4 last:border-0">
      <div className="min-w-0">
        <p className="text-lg font-medium">{title}</p>
        <p className="text-gray-500">{description}</p>
      </div>
      <button
        onClick={onClick}
        className={`shrink-0 rounded-full px-5 py-2 font-medium ${PRESSABLE} ${
          isDanger
            ? "bg-red-50 text-red-500 hover:bg-red-100"
            : "bg-gray-100 text-gray-900 hover:bg-gray-200"
        }`}
      >
        {buttonLabel}
      </button>
    </div>
  );
}
