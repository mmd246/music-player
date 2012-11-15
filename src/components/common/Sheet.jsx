import { X } from "lucide-react";
import { ROUND_ICON_BUTTON } from "../../helpers/touchStyles";
import { useEntrance } from "../../hooks/useEntrance";

// A pop-up that slides up on phones and sits in the middle on desktop.
export function Sheet({ title, onClose, children }) {
  const hasEntered = useEntrance();

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center bg-black/50 transition-opacity duration-300 md:items-center md:p-6 ${
        hasEntered ? "opacity-100" : "opacity-0"
      }`}
    >
      <button aria-label="Close" onClick={onClose} className="absolute inset-0 cursor-default" />

      <section
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl transition-all duration-500 ease-out md:max-w-xl md:rounded-3xl ${
          hasEntered ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        }`}
      >
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Close" className={ROUND_ICON_BUTTON}>
            <X size={26} />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}
