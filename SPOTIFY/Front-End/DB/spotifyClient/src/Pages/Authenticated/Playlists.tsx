import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ENV } from "../../Config/env";

interface GETPlaylist {
    id: string;
    title: string;
}

const Playlists = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);

    async function carregarDadesPlaylist(): Promise<void> {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/playlists`);
        const listPlaylist: GETPlaylist[] = await resposta.json() as GETPlaylist[];
        setPlaylists(listPlaylist);
    }

    useEffect(() => {
        void carregarDadesPlaylist();
    }, []);

    return (
        <main>
            <h2>Playlists</h2>
            <ul>
                {playlists.map((playlist) => (
                    <li key={playlist.id}>{playlist.title}</li>
                ))}
            </ul>
            <Link to="/User">Tornar a User</Link>
        </main>
    );
};

export default Playlists;
