import { useEffect, useState } from "react";
import { FaqPanel } from "../components/menu/FaqPanel";
import { PlayerStylesPanel } from "../components/menu/PlayerStylesPanel";
import { SettingsPanel } from "../components/menu/SettingsPanel";
import { TextPanel } from "../components/menu/TextPanel";
import { WidgetPanel } from "../components/menu/WidgetPanel";
import { LEGAL_TEXT } from "../constants/legalText";
import { PLAYER_STYLES } from "../constants/playerStyles";
import { getVisibleTracks } from "../helpers/trackHelpers";
import { useMusicPlayer } from "./useMusicPlayer";

export function useAppState() {
  const player = useMusicPlayer();

  const [openPage, setOpenPage] = useState(null); // null (songs) | favorites | playlists | recent
  const [activeTab, setActiveTab] = useState("songs");
  const [query, setQuery] = useState("");
  const [sortAZ, setSortAZ] = useState(false);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [openMenuId, setOpenMenuId] = useState(null);

  // side menu
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activePanel, setActivePanel] = useState(null); // a key of PANEL_TITLES
  const [isAutoUpdate, setIsAutoUpdate] = useState(true);
  const [playerStyleId, setPlayerStyleId] = useState("salmon");

  const playerStyle = PLAYER_STYLES.find((style) => style.id === playerStyleId);

  // The Escape key closes the menu, any open panel and any open page.
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key !== "Escape") return;
      setIsDrawerOpen(false);
      setActivePanel(null);
      setOpenPage(null);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const visibleTracks = getVisibleTracks({ tracks: player.tracks, query, sortAZ });

  // The small text under each box title.
  const boxSubtitles = {
    favorites: `${player.favoriteIds.length} songs`,
    playlists: `${player.playlists.length} playlists`,
    recent: `${player.recentIds.length} songs`,
  };

  /* ---- actions ---- */

  function resetFilters() {
    setQuery("");
    setSortAZ(false);
  }

  function toggleSelectMode() {
    setIsSelectMode((on) => !on);
    setSelectedIds([]);
    setOpenMenuId(null);
  }

  function toggleSelected(id) {
    setSelectedIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
    );
  }

  function removeSelected() {
    player.removeTracks(selectedIds);
    toggleSelectMode();
  }

  function handleRowTap(track) {
    if (isSelectMode) toggleSelected(track.id);
    else player.selectTrack(track.id);
  }

  function closePage() {
    setOpenPage(null);
  }

  function openPanel(id) {
    setIsDrawerOpen(false);
    setActivePanel(id);
  }

  function closePanel() {
    setActivePanel(null);
  }

  function runAndClose(action) {
    action();
    closePanel();
  }

  function removeAllSongs() {
    const shouldRemove = window.confirm("Remove all songs from the list?");
    if (shouldRemove) player.removeTracks(player.tracks.map((track) => track.id));
  }

  function renderPanel() {
    switch (activePanel) {
      case "settings":
        return (
          <SettingsPanel
            actions={{
              resetFilters: () => runAndClose(resetFilters),
              clearFavorites: () => runAndClose(player.clearFavorites),
              clearRecent: () => runAndClose(player.clearRecent),
              removeAllSongs: () => runAndClose(removeAllSongs),
            }}
          />
        );
      case "faq":
        return <FaqPanel />;
      case "agreement":
      case "privacy":
        return <TextPanel paragraphs={LEGAL_TEXT[activePanel]} />;
      case "styles":
        return <PlayerStylesPanel selectedId={playerStyleId} onSelect={setPlayerStyleId} />;
      case "widget":
        return <WidgetPanel player={player} styleClass={playerStyle.color} />;
      default:
        return null;
    }
  }

  function emptyMessage() {
    if (player.tracks.length === 0) return "No songs yet. Add music from this device to get started.";
    return "No songs match your search.";
  }

  return {
    player, playerStyle, boxSubtitles, visibleTracks,
    openPage, setOpenPage, closePage,
    activeTab, setActiveTab,
    query, setQuery, sortAZ, setSortAZ,
    isSelectMode, selectedIds, toggleSelectMode, removeSelected, handleRowTap,
    openMenuId, setOpenMenuId,
    isDrawerOpen, setIsDrawerOpen,
    isAutoUpdate, setIsAutoUpdate,
    activePanel, openPanel, closePanel, renderPanel,
    emptyMessage,
  };
}
