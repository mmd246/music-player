import {
  Clock, Disc, FileText, LayoutGrid, MessageCircle, Music, Settings, Shield,
  Shirt, Star,
} from "lucide-react";

export const DRAWER_LINKS = [
  { id: "settings", label: "Settings", icon: Settings },
  { id: "faq", label: "FAQ & feedback", icon: MessageCircle },
  { id: "agreement", label: "User Agreement", icon: FileText },
  { id: "privacy", label: "Privacy Policy", icon: Shield },
];

export const DRAWER_TOOLS = [
  { id: "styles", label: "Player styles", icon: Shirt },
  { id: "widget", label: "Home screen widget", icon: LayoutGrid },
];

export const LIBRARY_LINKS = [
  { id: null, label: "Songs", icon: Music },
  { id: "favorites", label: "Favorites", icon: Star },
  { id: "playlists", label: "Playlists", icon: Disc },
  { id: "recent", label: "Recent", icon: Clock },
];
