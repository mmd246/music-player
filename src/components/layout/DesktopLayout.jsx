import { useSpaceToPlayPause } from "../../hooks/useSpaceToPlayPause";
import { QuickBoxes } from "../home/QuickBoxes";
import { SearchBar } from "../home/SearchBar";
import { SongsSection } from "../home/SongsSection";
import { PanelHost } from "../menu/PanelHost";
import { PageHost } from "../pages/PageHost";
import { DesktopPlayerBar } from "../player/DesktopPlayerBar";
import { Sidebar } from "./Sidebar";

export function DesktopLayout({ app }) {
  const { player, playerStyle, openPage } = app;

  useSpaceToPlayPause(player.togglePlay);

  return (
    <div className="flex h-screen flex-col bg-gray-50 text-gray-900 antialiased">
      <div className="flex min-h-0 flex-1">
        <Sidebar app={app} />

        <main className="flex-1 overflow-y-auto">
          {openPage === null ? (
            <div className="mx-auto max-w-6xl px-8 pb-10 pt-4">
              <div className="max-w-2xl">
                <SearchBar query={app.query} onQueryChange={app.setQuery} />
              </div>
              <QuickBoxes subtitles={app.boxSubtitles} onOpen={app.setOpenPage} />
              <SongsSection app={app} />
            </div>
          ) : (
            <PageHost app={app} />
          )}
        </main>
      </div>

      <DesktopPlayerBar
        player={player}
        styleClass={playerStyle.color}
        onShuffle={player.shuffleAll}
      />

      <PanelHost app={app} />
    </div>
  );
}
