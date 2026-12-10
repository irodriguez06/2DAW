import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ENV } from "../../Config/env";

interface GETPlaylist {
    id: string;
    title: string;
    user: string;
}

const PlaylistManagement = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);

    async function carregarDadesPlaylist(): Promise<void> {
        const resposta = await fetch(`${ENV.API_BASE_URL}/playlists`);
        const listPlaylist: GETPlaylist[] = await resposta.json() as GETPlaylist[];
        setPlaylists(listPlaylist);
    }

    async function eliminarPlaylist(playlist: GETPlaylist): Promise<void> {
        const resposta = await fetch(`${ENV.API_BASE_URL}/playlists/${playlist.id}`, {
            method: "DELETE"
        });

        if (resposta.ok) {
            await carregarDadesPlaylist();
        }
    }

    useEffect(() => {
        void carregarDadesPlaylist();
    }, []);

    return (
        <main>
            <h2>Gestió de playlists</h2>
            <ul>
                {playlists.map((playlist) => (
                    <li key={playlist.id}>
                        {playlist.title} - Usuari: {playlist.user}
                        <button type="button" onClick={() => eliminarPlaylist(playlist)}>
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>
            <Link to="/Admin">Tornar a Admin</Link>
        </main>
    );
};

export default PlaylistManagement;
