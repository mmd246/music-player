import { Music } from "lucide-react";
import { AddSongsButton } from "./AddSongsButton";
import { FadeIn } from "./FadeIn";

export function EmptyState({ message, onAddFiles, showAddButton }) {
  return (
    <FadeIn className="flex flex-col items-center gap-5 px-6 py-16 text-center">
      <span className="flex h-24 w-24 animate-pulse items-center justify-center rounded-full bg-gradient-to-br from-rose-100 to-orange-100 text-red-300">
        <Music size={40} />
      </span>
      <p className="max-w-xs text-lg text-gray-500">{message}</p>
      {showAddButton && (
        <AddSongsButton
          onFiles={onAddFiles}
          className="rounded-full bg-red-500 px-7 py-3 text-lg font-medium text-white shadow-lg hover:shadow-xl"
        >
          Add songs from this device
        </AddSongsButton>
      )}
    </FadeIn>
  );
}
