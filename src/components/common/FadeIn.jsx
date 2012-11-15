import { useEntrance } from "../../hooks/useEntrance";

export function FadeIn({ children, className = "", from = "translate-y-3" }) {
  const hasEntered = useEntrance();
  const stateClass = hasEntered ? "translate-y-0 opacity-100" : `${from} opacity-0`;

  return (
    <div className={`transition-all duration-500 ease-out ${stateClass} ${className}`}>
      {children}
    </div>
  );
}
