export interface ReproduintProps {
  playingTrackTitle: string | null;
  stop: () => void;
  isPlaying?: boolean;
  audioUrl?: string | null;
}