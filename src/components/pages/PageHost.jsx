import { FavoritesPage } from "./FavoritesPage";
import { PlaylistsPage } from "./PlaylistsPage";
import { RecentPage } from "./RecentPage";

// Shows the page picked with the boxes (or the sidebar on desktop).
export function PageHost({ app }) {
  const { openPage, player, closePage } = app;

  if (openPage === "favorites") return <FavoritesPage player={player} onBack={closePage} />;
  if (openPage === "playlists") return <PlaylistsPage player={player} onBack={closePage} />;
  if (openPage === "recent") return <RecentPage player={player} onBack={closePage} />;
  return null;
}
