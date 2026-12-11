import { useEffect, useState, type SubmitEvent } from "react";
import { Link } from "react-router";
import type { GETArtist } from "../../APIManagment/Artist/Interfaces/Artist";
import { ENV } from "../../Config/env";

interface GETCountry {
    id: string;
    name: string;
}

const ArtistManagement = () => {
    const [artists, setArtists] = useState<GETArtist[]>([]);
    const [countries, setCountries] = useState<GETCountry[]>([]);
    const [editingArtist, setEditingArtist] = useState<GETArtist | null>(null);
    const [editedName, setEditedName] = useState("");
    const [editedAlias, setEditedAlias] = useState("");
    const [editedCountry, setEditedCountry] = useState("");

    async function carregarDadesArtist(): Promise<void> {
        const resposta = await fetch(`${ENV.API_BASE_URL}/artists`);
        const listArtist: GETArtist[] = await resposta.json() as GETArtist[];
        setArtists(listArtist);
    }

    async function carregarDadesCountry(): Promise<void> {
        const resposta = await fetch(`${ENV.API_BASE_URL}/countries`);
        const listCountry: GETCountry[] = await resposta.json() as GETCountry[];
        setCountries(listCountry);
    }

    async function crearArtist(event: SubmitEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();
        const dades = new FormData(event.currentTarget);

        await fetch(`${ENV.API_BASE_URL}/artists/new`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nom: String(dades.get("nom") ?? "").trim(),
                alias: String(dades.get("alias") ?? "").trim(),
                pais: String(dades.get("pais") ?? "")
            })
        });

        await carregarDadesArtist();
    }

    async function editarArtist(event: SubmitEvent<HTMLFormElement>): Promise<void> {
        event.preventDefault();
        if (editingArtist === null) {
            return;
        }

        const resposta = await fetch(`${ENV.API_BASE_URL}/artists/${editingArtist.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nom: editedName,
                alias: editedAlias,
                pais: editedCountry
            })
        });

        if (resposta.ok) {
            setEditingArtist(null);
            await carregarDadesArtist();
        }
    }

    useEffect(() => {
        void carregarDadesArtist();
        void carregarDadesCountry();
    }, []);

    return (
        <main>
            <h2>Gestió d'artistes</h2>
            <form onSubmit={crearArtist}>
                <label>
                    Nom:
                    <input type="text" name="nom" required />
                </label>
                <label>
                    Alias:
                    <input type="text" name="alias" required />
                </label>
                <label>
                    País:
                    <select name="pais" required>
                        {countries.map((country) => (
                            <option key={country.id} value={country.name}>
                                {country.name}
                            </option>
                        ))}
                    </select>
                </label>
                <button type="submit">Crear artista</button>
            </form>

            <ul>
                {artists.map((artist) => (
                    <li key={artist.id}>
                        {artist.nom} - {artist.alias ?? ""} - {artist.pais}
                        <button
                            type="button"
                            onClick={() => {
                                setEditingArtist(artist);
                                setEditedName(artist.nom);
                                setEditedAlias(artist.alias ?? "");
                                setEditedCountry(artist.pais);
                            }}
                        >
                            Editar
                        </button>
                    </li>
                ))}
            </ul>

            {editingArtist !== null && (
                <form onSubmit={editarArtist}>
                    <label>
                        Nom:
                        <input
                            type="text"
                            value={editedName}
                            onChange={(event) => setEditedName(event.target.value)}
                            required
                        />
                    </label>
                    <label>
                        Alias:
                        <input
                            type="text"
                            value={editedAlias}
                            onChange={(event) => setEditedAlias(event.target.value)}
                            required
                        />
                    </label>
                    <label>
                        País:
                        <select
                            value={editedCountry}
                            onChange={(event) => setEditedCountry(event.target.value)}
                            required
                        >
                            {countries.map((country) => (
                                <option key={country.id} value={country.name}>
                                    {country.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <button type="submit">Desar canvis</button>
                    <button type="button" onClick={() => setEditingArtist(null)}>
                        Cancel·lar
                    </button>
                </form>
            )}

            <Link to="/Admin">Tornar a Admin</Link>
        </main>
    );
};

export default ArtistManagement;
