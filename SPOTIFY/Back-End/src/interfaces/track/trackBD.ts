import { Track } from "./track"

export interface TrackBD extends Track {
    id: string;
    audio_file?: string | null;
}
