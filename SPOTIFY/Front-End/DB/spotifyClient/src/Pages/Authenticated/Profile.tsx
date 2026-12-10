import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { GETTrack } from "../../APIManagment/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";
import { getUser } from "../../Config/user";

interface GETHistory {
    id: string;
    user: string;
    track: string;
    date: string;
}

interface GETPlaylist {
    id: string;
    title: string;
    user: string;
}

const Profile = () => {
    const [history, setHistory] = useState<GETHistory[]>([]);
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [tracks, setTracks] = useState<GETTrack[]>([]);

    async function carregarDades(): Promise<void> {
        const historyResponse = await fetch(`${ENV.API_BASE_URL}/histories`);
        const allHistory: GETHistory[] = await historyResponse.json() as GETHistory[];
        const userHistory = allHistory
            .filter((item) => item.user === getUser())
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setHistory(userHistory);

        const playlistsResponse = await fetch(`${ENV.API_BASE_URL}/playlists`);
        const allPlaylists: GETPlaylist[] = await playlistsResponse.json() as GETPlaylist[];
        setPlaylists(allPlaylists.filter((playlist) => playlist.user === getUser()));

        const tracksResponse = await fetch(`${ENV.API_BASE_URL}/tracks`);
        const trackList: GETTrack[] = await tracksResponse.json() as GETTrack[];
        setTracks(trackList);
    }

    useEffect(() => {
        void carregarDades();
    }, []);

    return (
        <main>
            <h2>Perfil</h2>
            <h3>Historial</h3>
            <ul>
                {history.map((item) => {
                    const track = tracks.find((trackItem) => trackItem.id === item.track);

                    return (
                        <li key={item.id}>
                            {track?.title ?? item.track} - {new Date(item.date).toLocaleString()}
                        </li>
                    );
                })}
            </ul>

            <h3>Playlists</h3>
            <ul>
                {playlists.map((playlist) => (
                    <li key={playlist.id}>{playlist.title}</li>
                ))}
            </ul>

            <Link to="/User">Tornar a User</Link>
        </main>
    );
};

export default Profile;
