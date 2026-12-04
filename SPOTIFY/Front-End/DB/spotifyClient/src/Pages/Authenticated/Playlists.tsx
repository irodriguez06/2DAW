import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { SubmitEvent } from "react";
import type { GETTrack } from "../../APIManagment/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";
import { getUser } from "../../Config/user";

interface GETPlaylist {
    id: string;
    title: string;
    user: string;
}

interface GETPlaylistTracks {
    playlist: string;
    track: string;
}

const Playlists = () => {
    const [playlists, setPlaylists] = useState<GETPlaylist[]>([]);
    const [selectedPlaylist, setSelectedPlaylist] = useState<GETPlaylist | null>(null);
    const [playlistTracks, setPlaylistTracks] = useState<GETTrack[]>([]);
    const [editingPlaylist, setEditingPlaylist] = useState<GETPlaylist | null>(null);
    const [editedTitle, setEditedTitle] = useState("");

    async function carregarDadesPlaylist(): Promise<void> {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/playlists`);
        const allPlaylists: GETPlaylist[] = await resposta.json() as GETPlaylist[];
        setPlaylists(allPlaylists.filter((playlist) => playlist.user === getUser()));
    }

    async function crearPlaylist(event: SubmitEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const title = String(formData.get("title") ?? "").trim();

        await fetch(`${ENV.API_BASE_URL}/playlists`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                user: getUser()
            })
        });

        await carregarDadesPlaylist();
    }

    async function eliminarPlaylist(playlist: GETPlaylist): Promise<void> {
        const resposta = await fetch(`${ENV.API_BASE_URL}/playlists/${playlist.id}`, {
            method: "DELETE"
        });

        if (resposta.ok) {
            if (selectedPlaylist?.id === playlist.id) {
                setSelectedPlaylist(null);
                setPlaylistTracks([]);
            }

            await carregarDadesPlaylist();
        }
    }

    async function editarPlaylist(event: SubmitEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();
        if (editingPlaylist === null) {
            return;
        }

        const resposta = await fetch(`${ENV.API_BASE_URL}/playlists/${editingPlaylist.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: editedTitle,
                user: getUser()
            })
        });

        if (resposta.ok) {
            if (selectedPlaylist?.id === editingPlaylist.id) {
                setSelectedPlaylist({
                    ...selectedPlaylist,
                    title: editedTitle
                });
            }

            setEditingPlaylist(null);
            await carregarDadesPlaylist();
        }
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

    async function treureTrack(track: GETTrack): Promise<void> {
        if (selectedPlaylist === null) {
            return;
        }

        const resposta = await fetch(
            `${ENV.API_BASE_URL}/playlisttracks/${selectedPlaylist.id}/${track.id}`,
            { method: "DELETE" }
        );

        if (resposta.ok) {
            setPlaylistTracks((currentTracks) =>
                currentTracks.filter((currentTrack) => currentTrack.id !== track.id)
            );
        }
    }

    useEffect(() => {
        void carregarDadesPlaylist();
    }, []);

    return (
        <main>
            <h2>Playlists</h2>
            <form onSubmit={crearPlaylist}>
                <label>
                    Nom de la playlist:
                    <input type="text" name="title" required />
                </label>
                <button type="submit">Crear playlist</button>
            </form>

            <ul>
                {playlists.map((playlist) => (
                    <li key={playlist.id}>
                        <button type="button" onClick={() => seleccionarPlaylist(playlist)}>
                            {playlist.title}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setEditingPlaylist(playlist);
                                setEditedTitle(playlist.title);
                            }}
                        >
                            Editar
                        </button>
                        <button type="button" onClick={() => eliminarPlaylist(playlist)}>
                            Eliminar
                        </button>
                    </li>
                ))}
            </ul>

            {editingPlaylist !== null && (
                <form onSubmit={editarPlaylist}>
                    <label>
                        Nou nom:
                        <input
                            type="text"
                            value={editedTitle}
                            onChange={(event) => setEditedTitle(event.target.value)}
                            required
                        />
                    </label>
                    <button type="submit">Desar</button>
                    <button type="button" onClick={() => setEditingPlaylist(null)}>
                        Cancel·lar
                    </button>
                </form>
            )}

            {selectedPlaylist !== null && (
                <section>
                    <h3>Cançons de {selectedPlaylist.title}</h3>
                    <ul>
                        {playlistTracks.map((track) => (
                            <li key={track.id}>
                                {track.title}
                                <button type="button" onClick={() => treureTrack(track)}>
                                    Treure de la playlist
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            <Link to="/User">Tornar a User</Link>
        </main>
    );
};

export default Playlists;
