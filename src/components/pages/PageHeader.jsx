import { ChevronLeft } from "lucide-react";

export function PageHeader({ title, subtitle, colors, onBack, actions }) {
  return (
    <header className={`rounded-3xl bg-gradient-to-br p-6 text-white shadow-lg md:p-8 ${colors}`}>
      <button
        onClick={onBack}
        aria-label="Back"
        className="-ml-2 rounded-full p-2 transition duration-200 hover:bg-white/20 active:scale-90"
      >
        <ChevronLeft size={28} />
      </button>
      <h1 className="mt-6 text-3xl font-bold md:text-4xl">{title}</h1>
      <p className="mt-1 text-white/80">{subtitle}</p>
      {actions && <div className="mt-5 flex flex-wrap gap-3">{actions}</div>}
    </header>
  );
}
