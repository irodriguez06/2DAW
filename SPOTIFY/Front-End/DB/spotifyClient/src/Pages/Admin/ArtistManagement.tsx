import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { GETArtist } from "../../APIManagment/Artist/Interfaces/Artist";
import { ENV } from "../../Config/env";

const ArtistManagement = () => {
    const [artists, setArtists] = useState<GETArtist[]>([]);

    async function carregarDadesArtist(): Promise<void> {
        const resposta = await fetch(`${ENV.API_BASE_URL}/artists`);
        const listArtist: GETArtist[] = await resposta.json() as GETArtist[];
        setArtists(listArtist);
    }

    useEffect(() => {
        void carregarDadesArtist();
    }, []);

    return (
        <main>
            <h2>Gestió d'artistes</h2>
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
