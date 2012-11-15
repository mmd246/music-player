import { useContext } from "react";
import { DesktopContext } from "../../context/DesktopContext";
import { useEntrance } from "../../hooks/useEntrance";
import { FadeIn } from "../common/FadeIn";
import { PageHeader } from "./PageHeader";

// On the phone: a full screen page that slides in from the right.
// On desktop: it simply fills the main area, so the sidebar stays visible.
export function FullPage({ title, subtitle, colors, onBack, actions, children }) {
  const isDesktop = useContext(DesktopContext);
  const hasEntered = useEntrance();

  const header = (
    <PageHeader
      title={title}
      subtitle={subtitle}
      colors={colors}
      onBack={onBack}
      actions={actions}
    />
  );

  if (isDesktop) {
    return (
      <FadeIn className="mx-auto max-w-6xl px-8 pb-10 pt-6">
        {header}
        <div className="mt-4">{children}</div>
      </FadeIn>
    );
  }

  return (
    <div
      className={`fixed inset-0 z-20 overflow-y-auto bg-white transition-transform duration-500 ease-out ${
        hasEntered ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="mx-auto max-w-3xl px-4 pb-40 pt-4">
        {header}
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}
