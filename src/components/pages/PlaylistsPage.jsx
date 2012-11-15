import { useContext, useState } from "react";
import { Plus } from "lucide-react";
import { COVER_COLORS } from "../../constants/coverColors";
import { DesktopContext } from "../../context/DesktopContext";
import { getBoxColors } from "../../helpers/getBoxColors";
import { PRESSABLE } from "../../helpers/touchStyles";
import { EmptyState } from "../common/EmptyState";
import { FullPage } from "./FullPage";
import { PlaylistCard } from "./PlaylistCard";
import { PlaylistDetail } from "./PlaylistDetail";

export function PlaylistsPage({ player, onBack }) {
  const [newName, setNewName] = useState("");
  const [openPlaylistId, setOpenPlaylistId] = useState(null);

  const isDesktop = useContext(DesktopContext);

  const openPlaylist = player.playlists.find((p) => p.id === openPlaylistId) ?? null;

  function handleCreate() {
    if (!newName.trim()) return;
    player.createPlaylist(newName);
    setNewName("");
  }

  // On desktop the open playlist takes the place of the list.
  if (isDesktop && openPlaylist) {
    return (
      <PlaylistDetail
        playlist={openPlaylist}
        player={player}
        onBack={() => setOpenPlaylistId(null)}
      />
    );
  }

  return (
    <>
      <FullPage
        title="Playlists"
        subtitle={`${player.playlists.length} playlists`}
        colors={getBoxColors("playlists")}
        onBack={onBack}
      >
        {/* Create a playlist */}
        <div className="flex items-center gap-3 rounded-full bg-gray-100 py-2 pl-5 pr-2 transition-all duration-300 focus-within:bg-white focus-within:shadow-lg focus-within:ring-2 focus-within:ring-red-200">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            placeholder="New playlist name"
            className="w-full min-w-0 bg-transparent py-2 outline-none placeholder:text-gray-400"
          />
          <button
            onClick={handleCreate}
            disabled={!newName.trim()}
            className={`flex shrink-0 items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 font-medium text-white disabled:opacity-40 ${PRESSABLE}`}
          >
            <Plus size={18} />
            Create
          </button>
        </div>

        {player.playlists.length > 0 ? (
          <ul className="mt-4 grid md:grid-cols-2 md:gap-x-10">
            {player.playlists.map((playlist, index) => (
              <PlaylistCard
                key={playlist.id}
                playlist={playlist}
                coverClass={COVER_COLORS[index % COVER_COLORS.length]}
                onOpen={() => setOpenPlaylistId(playlist.id)}
                onDelete={() => player.deletePlaylist(playlist.id)}
              />
            ))}
          </ul>
        ) : (
          <EmptyState message="No playlists yet. Type a name above to create your first one." />
        )}
      </FullPage>

      {openPlaylist && (
        <PlaylistDetail
          playlist={openPlaylist}
          player={player}
          onBack={() => setOpenPlaylistId(null)}
        />
      )}
    </>
  );
}
