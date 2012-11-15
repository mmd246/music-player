import { COVER_COLORS } from "../constants/coverColors";

// "Artist - Title.mp3" becomes { artist: "Artist", title: "Title" }
export function parseFileName(fileName) {
  const name = fileName.replace(/\.[^/.]+$/, "");
  const [artist, ...rest] = name.split(" - ");
  if (rest.length === 0) return { title: name, artist: "Unknown artist" };
  return { artist, title: rest.join(" - ") };
}

export function createTrack(file, id, coverIndex) {
  return {
    id,
    ...parseFileName(file.name),
    url: URL.createObjectURL(file),
    cover: COVER_COLORS[coverIndex % COVER_COLORS.length],
  };
}

export function randomIndexExcept(excluded, length) {
  if (length < 2) return 0;
  let index = excluded;
  while (index === excluded) index = Math.floor(Math.random() * length);
  return index;
}

export function getVisibleTracks({ tracks, query, sortAZ }) {
  let list = tracks;

  const search = query.trim().toLowerCase();
  if (search) {
    list = list.filter((t) => `${t.title} ${t.artist}`.toLowerCase().includes(search));
  }

  if (sortAZ) {
    list = [...list].sort((a, b) => a.title.localeCompare(b.title));
  }
  return list;
}
