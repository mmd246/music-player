import { Heart, Play, Shuffle } from "lucide-react";
import { getBoxColors } from "../../helpers/getBoxColors";
import { EmptyState } from "../common/EmptyState";
import { FullPage } from "./FullPage";
import { HeaderButton } from "./HeaderButton";
import { PageSongRow } from "./PageSongRow";
import { SongList } from "./SongList";

export function FavoritesPage({ player, onBack }) {
  const songs = player.findTracks(player.favoriteIds);
  const ids = songs.map((song) => song.id);

  return (
    <FullPage
      title="Favorites"
      subtitle={`${songs.length} songs`}
      colors={getBoxColors("favorites")}
      onBack={onBack}
      actions={
        <>
          <HeaderButton icon={Play} label="Play all" disabled={!songs.length} onClick={() => player.playList(ids)} />
          <HeaderButton icon={Shuffle} label="Shuffle" disabled={!songs.length} onClick={() => player.shuffleList(ids)} />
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
              actionIcon={Heart}
              actionLabel="Remove from favorites"
              iconClass="fill-red-500 text-red-500"
              onTap={() => player.selectTrack(song.id, ids)}
              onAction={() => player.toggleFavorite(song.id)}
            />
          ))}
        </SongList>
      ) : (
        <EmptyState message="No favorites yet. Open the ⋮ menu next to a song and choose “Add to favorites”." />
      )}
    </FullPage>
  );
}
