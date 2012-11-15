import { useEffect, useRef, useState } from "react";
import { createTrack, randomIndexExcept } from "../helpers/trackHelpers";

export function useMusicPlayer() {
  const [tracks, setTracks] = useState([]);
  const [currentId, setCurrentId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffleOn, setIsShuffleOn] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [recentIds, setRecentIds] = useState([]);
  const [playlists, setPlaylists] = useState([]); // { id, name, trackIds }
  const [volume, setVolume] = useState(1); // 0 to 1

  // The ids "next" moves through. null means the whole library.
  const [queueIds, setQueueIds] = useState(null);

  const audioRef = useRef(null);
  if (audioRef.current === null) audioRef.current = new Audio();
  const handleEndedRef = useRef(() => {});

  const current = tracks.find((track) => track.id === currentId) ?? null;

  function findTracks(ids) {
    return ids.map((id) => tracks.find((t) => t.id === id)).filter(Boolean);
  }

  /* ---- playing ---- */

  function playTrack(id, queue = null) {
    const track = tracks.find((t) => t.id === id);
    if (!track) return;

    const audio = audioRef.current;
    audio.src = track.url;
    audio.play().catch(() => {});

    setCurrentId(id);
    setQueueIds(queue);
    setPosition(0);
    setRecentIds((ids) => [id, ...ids.filter((x) => x !== id)].slice(0, 50));
  }

  // Used when the person taps a song. `queue` is the list it was tapped in.
  function selectTrack(id, queue = null) {
    if (id === currentId) {
      togglePlay();
      return;
    }
    setIsShuffleOn(false);
    playTrack(id, queue);
  }

  function togglePlay() {
    const audio = audioRef.current;
    if (!current) return;
    if (audio.paused) audio.play();
    else audio.pause();
  }

  // Shuffle a list of ids, or the whole library when no ids are given.
  function shuffleList(ids = null) {
    const list = ids ? findTracks(ids) : tracks;
    if (list.length === 0) return;

    setIsShuffleOn(true);
    playTrack(list[Math.floor(Math.random() * list.length)].id, ids);
  }

  function shuffleAll() {
    shuffleList(null);
  }

  // Play a list from its first song, in order.
  function playList(ids) {
    if (ids.length === 0) return;
    setIsShuffleOn(false);
    playTrack(ids[0], ids);
  }

  function skipNext(isAutomatic = false) {
    const queue = queueIds ? findTracks(queueIds) : tracks;
    if (queue.length === 0) return;

    const index = queue.findIndex((t) => t.id === currentId);
    if (index === -1) return playTrack(queue[0].id, queueIds);

    const isLastTrack = index === queue.length - 1;
    if (isAutomatic && isLastTrack && !isShuffleOn) {
      setIsPlaying(false);
      setPosition(0);
      return;
    }

    const nextIndex = isShuffleOn
      ? randomIndexExcept(index, queue.length)
      : (index + 1) % queue.length;
    playTrack(queue[nextIndex].id, queueIds);
  }

  function seek(seconds) {
    audioRef.current.currentTime = seconds;
    setPosition(seconds);
  }

  function changeVolume(value) {
    audioRef.current.volume = value;
    setVolume(value);
  }

  /* ---- library ---- */

  function addFiles(fileList) {
    const audioFiles = Array.from(fileList).filter((f) => f.type.startsWith("audio/"));
    const startId = Date.now();
    setTracks((all) => [
      ...all,
      ...audioFiles.map((file, i) => createTrack(file, startId + i, all.length + i)),
    ]);
  }

  function removeTracks(ids) {
    if (ids.includes(currentId)) {
      audioRef.current.pause();
      audioRef.current.removeAttribute("src");
      setCurrentId(null);
      setPosition(0);
      setDuration(0);
    }
    tracks.filter((t) => ids.includes(t.id)).forEach((t) => URL.revokeObjectURL(t.url));

    setTracks((all) => all.filter((t) => !ids.includes(t.id)));
    setFavoriteIds((all) => all.filter((id) => !ids.includes(id)));
    setRecentIds((all) => all.filter((id) => !ids.includes(id)));
    setPlaylists((all) =>
      all.map((p) => ({ ...p, trackIds: p.trackIds.filter((id) => !ids.includes(id)) }))
    );
  }

  /* ---- favorites and recent ---- */

  function toggleFavorite(id) {
    setFavoriteIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
    );
  }

  function clearFavorites() {
    setFavoriteIds([]);
  }

  function removeFromRecent(id) {
    setRecentIds((ids) => ids.filter((x) => x !== id));
  }

  function clearRecent() {
    setRecentIds([]);
  }

  /* ---- playlists ---- */

  function createPlaylist(name) {
    setPlaylists((all) => [...all, { id: Date.now(), name: name.trim(), trackIds: [] }]);
  }

  function deletePlaylist(playlistId) {
    setPlaylists((all) => all.filter((p) => p.id !== playlistId));
  }

  function addToPlaylist(playlistId, trackId) {
    setPlaylists((all) =>
      all.map((p) =>
        p.id === playlistId && !p.trackIds.includes(trackId)
          ? { ...p, trackIds: [...p.trackIds, trackId] }
          : p
      )
    );
  }

  function removeFromPlaylist(playlistId, trackId) {
    setPlaylists((all) =>
      all.map((p) =>
        p.id === playlistId
          ? { ...p, trackIds: p.trackIds.filter((id) => id !== trackId) }
          : p
      )
    );
  }

  /* ---- keep React state in sync with the audio element ---- */

  handleEndedRef.current = () => skipNext(true);

  useEffect(() => {
    const audio = audioRef.current;
    const listeners = {
      play: () => setIsPlaying(true),
      pause: () => setIsPlaying(false),
      timeupdate: () => setPosition(audio.currentTime),
      loadedmetadata: () => setDuration(audio.duration),
      ended: () => handleEndedRef.current(),
    };

    Object.entries(listeners).forEach(([name, fn]) => audio.addEventListener(name, fn));
    return () => {
      audio.pause();
      Object.entries(listeners).forEach(([name, fn]) => audio.removeEventListener(name, fn));
    };
  }, []);

  return {
    tracks, current, isPlaying, position, duration, volume, isShuffleOn,
    favoriteIds, recentIds, playlists,
    findTracks, selectTrack, togglePlay, shuffleAll, shuffleList, playList, skipNext, seek, changeVolume,
    addFiles, removeTracks,
    toggleFavorite, clearFavorites, removeFromRecent, clearRecent,
    createPlaylist, deletePlaylist, addToPlaylist, removeFromPlaylist,
  };
}
