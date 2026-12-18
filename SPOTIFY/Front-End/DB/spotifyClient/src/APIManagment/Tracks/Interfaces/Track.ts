export interface GETTrack {
    id: string;
    title: string;
    artist: string;
    artist_id: string;
    duration: number;
    audio_file?: string | null;
}