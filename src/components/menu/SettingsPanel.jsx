import { SettingsRow } from "./SettingsRow";

export function SettingsPanel({ actions }) {
  return (
    <div>
      <SettingsRow
        title="Search and filters"
        description="Go back to the full song list."
        buttonLabel="Reset"
        onClick={actions.resetFilters}
      />
      <SettingsRow
        title="Favorites"
        description="Remove the heart from every song."
        buttonLabel="Clear"
        onClick={actions.clearFavorites}
      />
      <SettingsRow
        title="Recent"
        description="Forget which songs you played lately."
        buttonLabel="Clear"
        onClick={actions.clearRecent}
      />
      <SettingsRow
        title="All songs"
        description="Remove every song from the list."
        buttonLabel="Remove"
        isDanger
        onClick={actions.removeAllSongs}
      />
    </div>
  );
}
