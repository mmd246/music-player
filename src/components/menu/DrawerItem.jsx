export function DrawerItem({ icon: Icon, label, onClick, rightSide }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-5 rounded-2xl px-3 py-4 text-left transition duration-200 hover:bg-gray-100 active:scale-[0.98]"
    >
      <Icon size={26} className="shrink-0" />
      <span className="flex-1 text-xl">{label}</span>
      {rightSide}
    </button>
  );
}
