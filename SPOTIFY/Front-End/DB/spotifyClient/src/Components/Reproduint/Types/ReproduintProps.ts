import type { RefObject } from "react";

export interface ReproduintProps {
  playingTrackTitle: string | null;
  stop: () => void;
  isPlaying?: boolean;
  audioUrl?: string | null;
  audioRef?: RefObject<HTMLAudioElement | null>;
}