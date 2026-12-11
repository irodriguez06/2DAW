import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { GETTrack } from "../../APIManagment/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";

interface GETHistory {
    id: string;
    user: string;
    track: string;
    date: string;
}

const HistoryManagement = () => {
    const [history, setHistory] = useState<GETHistory[]>([]);
    const [tracks, setTracks] = useState<GETTrack[]>([]);

    async function carregarDades(): Promise<void> {
        const historyResponse = await fetch(`${ENV.API_BASE_URL}/histories`);
        const allHistory: GETHistory[] = await historyResponse.json() as GETHistory[];
        setHistory(allHistory.sort((a, b) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        ));

        const tracksResponse = await fetch(`${ENV.API_BASE_URL}/tracks`);
        const listTrack: GETTrack[] = await tracksResponse.json() as GETTrack[];
        setTracks(listTrack);
    }

    useEffect(() => {
        void carregarDades();
    }, []);

    return (
        <main>
            <h2>Historial global</h2>
            <ul>
                {history.map((item) => {
                    const track = tracks.find((trackItem) => trackItem.id === item.track);
                    return (
                        <li key={item.id}>
                            Usuari: {item.user} - {track?.title ?? item.track} - {new Date(item.date).toLocaleString()}
                        </li>
                    );
                })}
            </ul>
            <Link to="/Admin">Tornar a Admin</Link>
        </main>
    );
};

export default HistoryManagement;
