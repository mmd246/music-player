import { QuickBoxes } from "../home/QuickBoxes";
import { SearchBar } from "../home/SearchBar";
import { SongsSection } from "../home/SongsSection";
import { PanelHost } from "../menu/PanelHost";
import { SideDrawer } from "../menu/SideDrawer";
import { PageHost } from "../pages/PageHost";
import { BottomPlayer } from "../player/BottomPlayer";

export function MobileLayout({ app }) {
  const { player, playerStyle } = app;

  return (
    <div className="min-h-screen scroll-smooth bg-gradient-to-b from-rose-50 via-white to-white pb-36 text-gray-900 antialiased">
      <div className="mx-auto w-full max-w-3xl px-4">
        <SearchBar
          query={app.query}
          onQueryChange={app.setQuery}
          onOpenMenu={() => app.setIsDrawerOpen(true)}
        />

        <QuickBoxes subtitles={app.boxSubtitles} onOpen={app.setOpenPage} />

        <SongsSection app={app} />
      </div>

      <PageHost app={app} />

      <BottomPlayer
        player={player}
        styleClass={playerStyle.color}
        onShuffle={player.shuffleAll}
      />

      <SideDrawer
        isOpen={app.isDrawerOpen}
        isAutoUpdate={app.isAutoUpdate}
        onClose={() => app.setIsDrawerOpen(false)}
        onOpenPanel={app.openPanel}
        onToggleAutoUpdate={() => app.setIsAutoUpdate((on) => !on)}
      />

      <PanelHost app={app} />
    </div>
  );
}
