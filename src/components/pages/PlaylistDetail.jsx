import { Play, Plus, Shuffle, X } from "lucide-react";
import { getBoxColors } from "../../helpers/getBoxColors";
import { FullPage } from "./FullPage";
import { HeaderButton } from "./HeaderButton";
import { PageSongRow } from "./PageSongRow";
import { SongList } from "./SongList";

export function PlaylistDetail({ playlist, player, onBack }) {
  const songs = player.findTracks(playlist.trackIds);
  const availableSongs = player.tracks.filter((t) => !playlist.trackIds.includes(t.id));

  return (
    <FullPage
      title={playlist.name}
      subtitle={`${songs.length} songs`}
      colors={getBoxColors("playlists")}
      onBack={onBack}
      actions={
        <>
          <HeaderButton icon={Play} label="Play" disabled={!songs.length} onClick={() => player.playList(playlist.trackIds)} />
          <HeaderButton icon={Shuffle} label="Shuffle" disabled={!songs.length} onClick={() => player.shuffleList(playlist.trackIds)} />
        </>
      }
    >
      <h2 className="mb-1 mt-2 text-xl font-semibold">In this playlist</h2>
      {songs.length > 0 ? (
        <SongList>
          {songs.map((song) => (
            <PageSongRow
              key={song.id}
              track={song}
              isCurrent={player.current?.id === song.id}
              isPlaying={player.isPlaying}
              actionIcon={X}
              actionLabel="Remove from playlist"
              onTap={() => player.selectTrack(song.id, playlist.trackIds)}
              onAction={() => player.removeFromPlaylist(playlist.id, song.id)}
            />
          ))}
        </SongList>
      ) : (
        <p className="py-4 text-gray-500">Nothing here yet. Add songs from the list below.</p>
      )}

      <h2 className="mb-1 mt-8 text-xl font-semibold">Add songs</h2>
      {availableSongs.length > 0 ? (
        <SongList>
          {availableSongs.map((song) => (
            <PageSongRow
              key={song.id}
              track={song}
              isCurrent={player.current?.id === song.id}
              isPlaying={player.isPlaying}
              actionIcon={Plus}
              actionLabel="Add to playlist"
              onTap={() => player.selectTrack(song.id)}
              onAction={() => player.addToPlaylist(playlist.id, song.id)}
            />
          ))}
        </SongList>
      ) : (
        <p className="py-4 text-gray-500">
          {player.tracks.length === 0
            ? "Add songs to your library first."
            : "All your songs are already in this playlist."}
        </p>
      )}
    </FullPage>
  );
}
