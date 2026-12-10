import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { ENV } from "../../Config/env";
import { getUser } from "../../Config/user";

interface GETPlaylist {
    id: string;
    title: string;
    user: string;
}

const AddToPlaylist = () => {
    const { trackId } = useParams();
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);

    async function carregarPlaylists(): Promise<void> {
        const resposta = await fetch(`${ENV.API_BASE_URL}/playlists`);
        const allPlaylists: GETPlaylist[] = await resposta.json() as GETPlaylist[];
        setPlaylists(allPlaylists.filter((playlist) => playlist.user === getUser()));
    }

    async function afegirTrack(playlistId: string): Promise<void> {
        if (trackId === undefined) {
            return;
        }

        await fetch(`${ENV.API_BASE_URL}/playlisttracks`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                playlist: playlistId,
                track: trackId
            })
        });
    }

    useEffect(() => {
        void carregarPlaylists();
    }, []);

    return (
        <main>
            <h2>Afegir a una playlist</h2>
            <ul>
                {playlists.map((playlist) => (
                    <li key={playlist.id}>
                        {playlist.title}
                        <button type="button" onClick={() => afegirTrack(playlist.id)}>
                            Afegir
                        </button>
                    </li>
                ))}
            </ul>
            <Link to="/Play">Tornar al reproductor</Link>
        </main>
    );
};

export default AddToPlaylist;
