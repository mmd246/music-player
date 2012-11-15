import { useEffect, useRef } from "react";

// On desktop the space bar plays and pauses, as long as you are not typing.
export function useSpaceToPlayPause(togglePlay) {
  const latestToggle = useRef(togglePlay);
  latestToggle.current = togglePlay;

  useEffect(() => {
    function handleKeyDown(event) {
      const tag = event.target.tagName;
      const isBusy = ["INPUT", "TEXTAREA", "BUTTON", "SELECT"].includes(tag);
      if (event.code !== "Space" || isBusy) return;

      event.preventDefault();
      latestToggle.current();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
}
