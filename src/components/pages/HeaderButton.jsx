import { PRESSABLE } from "../../helpers/touchStyles";

export function HeaderButton({ icon: Icon, label, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-2 rounded-full bg-white/20 px-5 py-2.5 font-medium backdrop-blur hover:bg-white/30 disabled:opacity-40 ${PRESSABLE}`}
    >
      <Icon size={18} />
      {label}
    </button>
  );
}
