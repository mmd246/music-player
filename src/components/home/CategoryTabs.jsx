import { TABS } from "../../constants/tabs";

export function CategoryTabs({ activeTab, onSelect }) {
  return (
    <nav className="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 py-2 md:gap-3">
      {TABS.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onSelect(tab.id)}
            className={`shrink-0 rounded-2xl px-5 py-2.5 text-xl font-medium transition-all duration-300 active:scale-95 ${
              isActive
                ? "bg-gray-900 text-white shadow-md"
                : "bg-transparent text-gray-500 hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
