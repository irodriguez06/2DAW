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
                    </li>
                ))}
            </ul>
            <Link to="/Admin">Tornar a Admin</Link>
        </main>
    );
};

export default ArtistManagement;
