import { Music, RefreshCw } from "lucide-react";
import { DRAWER_LINKS, DRAWER_TOOLS } from "../../constants/navigationLinks";
import { SwitchKnob } from "../common/SwitchKnob";
import { DrawerItem } from "./DrawerItem";

export function SideDrawer({ isOpen, isAutoUpdate, onClose, onOpenPanel, onToggleAutoUpdate }) {
  return (
    <div className={`fixed inset-0 z-40 ${isOpen ? "" : "pointer-events-none"}`}>
      {/* Dark layer behind the menu. Tapping it closes the menu. */}
      <button
        aria-label="Close menu"
        onClick={onClose}
        className={`absolute inset-0 cursor-default bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        className={`absolute left-0 top-0 h-full w-80 max-w-[85%] overflow-y-auto bg-white px-4 py-10 shadow-2xl transition-transform duration-300 ease-out md:w-96 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Account */}
        <div className="flex items-center gap-5 px-3 pb-8">
          <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gray-200 text-white">
            <Music size={42} />
          </span>
          <p className="text-xl font-semibold">Xiaomi Account</p>
        </div>

        <hr className="border-gray-200" />

        <nav className="py-4">
          {DRAWER_LINKS.map((link) => (
            <DrawerItem
              key={link.id}
              icon={link.icon}
              label={link.label}
              onClick={() => onOpenPanel(link.id)}
            />
          ))}
        </nav>

        <hr className="border-gray-200" />

        <nav className="py-4">
          <DrawerItem
            icon={RefreshCw}
            label="Update automatically"
            onClick={onToggleAutoUpdate}
            rightSide={<SwitchKnob isOn={isAutoUpdate} />}
          />
          {DRAWER_TOOLS.map((tool) => (
            <DrawerItem
              key={tool.id}
              icon={tool.icon}
              label={tool.label}
              onClick={() => onOpenPanel(tool.id)}
            />
          ))}
        </nav>
      </aside>
    </div>
  );
}
