import { DesktopLayout } from "./components/layout/DesktopLayout";
import { MobileLayout } from "./components/layout/MobileLayout";
import { DesktopContext } from "./context/DesktopContext";
import { useAppState } from "./hooks/useAppState";
import { useIsDesktop } from "./hooks/useIsDesktop";

export default function MiMusicApp() {
  const app = useAppState();
  const isDesktop = useIsDesktop();

  return (
    <DesktopContext.Provider value={isDesktop}>
      {isDesktop ? <DesktopLayout app={app} /> : <MobileLayout app={app} />}
    </DesktopContext.Provider>
  );
}
