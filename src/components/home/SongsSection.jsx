import { TABS } from "../../constants/tabs";
import { EmptyState } from "../common/EmptyState";
import { CategoryTabs } from "./CategoryTabs";
import { ListToolbar } from "./ListToolbar";
import { SongRow } from "./SongRow";

// Tabs, the shuffle row and the list of songs.
export function SongsSection({ app }) {
  const { player, activeTab, setActiveTab, sortAZ, setSortAZ, visibleTracks } = app;
  const { isSelectMode, selectedIds, openMenuId, setOpenMenuId } = app;

  const isSongsTab = activeTab === "songs";

  return (
    <>
      <CategoryTabs activeTab={activeTab} onSelect={setActiveTab} />

      {isSongsTab ? (
        <>
          <ListToolbar
            isSelectMode={isSelectMode}
            selectedCount={selectedIds.length}
            isSorted={sortAZ}
            onShuffle={player.shuffleAll}
            onToggleSort={() => setSortAZ((on) => !on)}
            onToggleSelectMode={app.toggleSelectMode}
            onDelete={app.removeSelected}
            onAddFiles={player.addFiles}
          />

          {visibleTracks.length > 0 ? (
            <ul className="grid md:grid-cols-2 md:gap-x-10">
              {visibleTracks.map((track) => (
                <SongRow
                  key={track.id}
                  track={track}
                  isCurrent={player.current?.id === track.id}
                  isFavorite={player.favoriteIds.includes(track.id)}
                  isSelectMode={isSelectMode}
                  isSelected={selectedIds.includes(track.id)}
                  isMenuOpen={openMenuId === track.id}
                  onTap={() => app.handleRowTap(track)}
                  onToggleMenu={() => setOpenMenuId(track.id)}
                  onToggleFavorite={() => {
                    player.toggleFavorite(track.id);
                    setOpenMenuId(null);
                  }}
                  onRemove={() => {
                    player.removeTracks([track.id]);
                    setOpenMenuId(null);
                  }}
                />
              ))}
            </ul>
          ) : (
            <EmptyState
              message={app.emptyMessage()}
              onAddFiles={player.addFiles}
              showAddButton={player.tracks.length === 0}
            />
          )}
        </>
      ) : (
        <EmptyState
          message={`${TABS.find((t) => t.id === activeTab).label} aren't available in this version.`}
        />
      )}

      {/* Invisible layer that closes an open song menu when you tap outside it */}
      {openMenuId !== null && (
        <button
          aria-label="Close menu"
          onClick={() => setOpenMenuId(null)}
          className="fixed inset-0 z-10 cursor-default"
        />
      )}
    </>
  );
}
