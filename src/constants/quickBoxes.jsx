import { Clock, Disc, Star } from "lucide-react";

// The three big boxes at the top of the screen.
export const QUICK_BOXES = [
  {
    id: "favorites",
    label: "Favorites",
    colors: "from-violet-500 to-indigo-700",
    icon: <Star size={30} className="fill-white text-white" />,
  },
  {
    id: "playlists",
    label: "Playlists",
    colors: "from-slate-900 to-cyan-700",
    icon: (
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
        <Disc size={18} className="text-slate-900" />
      </span>
    ),
  },
  {
    id: "recent",
    label: "Recent",
    colors: "from-orange-400 to-amber-600",
    icon: (
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
        <Clock size={18} className="text-orange-500" />
      </span>
    ),
  },
];
