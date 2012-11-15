// Only draws the switch. The row around it handles the click.
export function SwitchKnob({ isOn }) {
  return (
    <span
      className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
        isOn ? "bg-red-500" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white transition-transform ${
          isOn ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </span>
  );
}
