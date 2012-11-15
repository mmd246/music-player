import { PANEL_TITLES } from "../../constants/panelTitles";
import { Sheet } from "../common/Sheet";

// Shows the pop-up for Settings, FAQ, Player styles and so on.
export function PanelHost({ app }) {
  if (!app.activePanel) return null;

  return (
    <Sheet title={PANEL_TITLES[app.activePanel]} onClose={app.closePanel}>
      {app.renderPanel()}
    </Sheet>
  );
}
