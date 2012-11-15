export function SidebarItem({ icon: Icon, label, isActive = false, onClick, rightSide }) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3 text-left text-lg transition-all duration-200 active:scale-[0.98] ${
        isActive ? "bg-gray-900 text-white shadow-md" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <Icon size={22} className="shrink-0" />
      <span className="flex-1">{label}</span>
      {rightSide}
    </button>
  );
}
