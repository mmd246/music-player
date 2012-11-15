import { Play, Trash2, X } from "lucide-react";
import { getBoxColors } from "../../helpers/getBoxColors";
import { EmptyState } from "../common/EmptyState";
import { FullPage } from "./FullPage";
import { HeaderButton } from "./HeaderButton";
import { PageSongRow } from "./PageSongRow";
import { SongList } from "./SongList";

export function RecentPage({ player, onBack }) {
  const songs = player.findTracks(player.recentIds);
  const ids = songs.map((song) => song.id);

  return (
    <FullPage
      title="Recent"
      subtitle={`${songs.length} songs you played lately`}
      colors={getBoxColors("recent")}
      onBack={onBack}
      actions={
        <>
          <HeaderButton icon={Play} label="Play all" disabled={!songs.length} onClick={() => player.playList(ids)} />
          <HeaderButton icon={Trash2} label="Clear" disabled={!songs.length} onClick={player.clearRecent} />
        </>
      }
    >
      {songs.length > 0 ? (
        <SongList>
          {songs.map((song) => (
            <PageSongRow
              key={song.id}
              track={song}
              isCurrent={player.current?.id === song.id}
              isPlaying={player.isPlaying}
              actionIcon={X}
              actionLabel="Remove from recent"
              onTap={() => player.selectTrack(song.id, ids)}
              onAction={() => player.removeFromRecent(song.id)}
            />
          ))}
        </SongList>
      ) : (
        <EmptyState message="Nothing here yet. Songs you play will show up here." />
      )}
    </FullPage>
  );
}
