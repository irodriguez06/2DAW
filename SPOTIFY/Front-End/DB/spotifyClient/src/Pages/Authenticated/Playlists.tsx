import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { GETTrack } from "../../APIManagment/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";

interface GETPlaylist {
    id: string;
    title: string;
}

interface GETPlaylistTracks {
    id: string;
    playlist: string;
    track: string;
}

const Playlists = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [selectedPlaylist, setSelectedPlaylist] = useState<GETPlaylist | null>(null);
    const [playlistTracks, setPlaylistTracks] = useState<GETTrack[]>([]);

    async function carregarDadesPlaylist(): Promise<void> {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/playlists`);
        const listPlaylist: GETPlaylist[] = await resposta.json() as GETPlaylist[];
        setPlaylists(listPlaylist);
    }

    async function seleccionarPlaylist(playlist: GETPlaylist): Promise<void> {
        setSelectedPlaylist(playlist);
        setPlaylistTracks([]);

        const [playlistTracksResponse, tracksResponse] = await Promise.all([
            fetch(`${ENV.API_BASE_URL}/playlisttracks`),
            fetch(`${ENV.API_BASE_URL}/tracks`)
        ]);

        const playlistTrackLinks: GETPlaylistTracks[] =
            await playlistTracksResponse.json() as GETPlaylistTracks[];
        const allTracks: GETTrack[] = await tracksResponse.json() as GETTrack[];
        const selectedTracks = playlistTrackLinks
            .filter((link) => link.playlist === playlist.id)
            .map((link) => allTracks.find((track) => track.id === link.track))
            .filter((track): track is GETTrack => track !== undefined);

        setPlaylistTracks(selectedTracks);
    }

    useEffect(() => {
        void carregarDadesPlaylist();
    }, []);

    return (
        <main>
            <h2>Playlists</h2>
            <ul>
                {playlists.map((playlist) => (
                    <li key={playlist.id}>
                        <button type="button" onClick={() => seleccionarPlaylist(playlist)}>
                            {playlist.title}
                        </button>
                    </li>
                ))}
            </ul>

            {selectedPlaylist !== null && (
                <section>
                    <h3>Cançons de {selectedPlaylist.title}</h3>
                    <ul>
                        {playlistTracks.map((track) => (
                            <li key={track.id}>{track.title}</li>
                        ))}
                    </ul>
                </section>
            )}

            <Link to="/User">Tornar a User</Link>
        </main>
    );
};

export default Playlists;
