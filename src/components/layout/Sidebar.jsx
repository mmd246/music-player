import { Music, RefreshCw } from "lucide-react";
import {
  DRAWER_LINKS, DRAWER_TOOLS, LIBRARY_LINKS,
} from "../../constants/navigationLinks";
import { SwitchKnob } from "../common/SwitchKnob";
import { SidebarItem } from "./SidebarItem";
import { SidebarTitle } from "./SidebarTitle";

export function Sidebar({ app }) {
  return (
    <aside className="flex w-72 shrink-0 flex-col gap-1 overflow-y-auto border-r border-gray-100 bg-white px-4 py-6 xl:w-80">
      <div className="mb-4 flex items-center gap-4 px-2">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gray-200 text-white">
          <Music size={26} />
        </span>
        <p className="text-lg font-semibold">Xiaomi Account</p>
      </div>

      <SidebarTitle>Library</SidebarTitle>
      {LIBRARY_LINKS.map((link) => (
        <SidebarItem
          key={link.label}
          icon={link.icon}
          label={link.label}
          isActive={app.openPage === link.id}
          onClick={() => app.setOpenPage(link.id)}
        />
      ))}

      <hr className="my-4 border-gray-100" />

      <SidebarTitle>More</SidebarTitle>
      {DRAWER_LINKS.map((link) => (
        <SidebarItem
          key={link.id}
          icon={link.icon}
          label={link.label}
          onClick={() => app.openPanel(link.id)}
        />
      ))}
      <SidebarItem
        icon={RefreshCw}
        label="Update automatically"
        onClick={() => app.setIsAutoUpdate((on) => !on)}
        rightSide={<SwitchKnob isOn={app.isAutoUpdate} />}
      />
      {DRAWER_TOOLS.map((tool) => (
        <SidebarItem
          key={tool.id}
          icon={tool.icon}
          label={tool.label}
          onClick={() => app.openPanel(tool.id)}
        />
      ))}
    </aside>
  );
}
