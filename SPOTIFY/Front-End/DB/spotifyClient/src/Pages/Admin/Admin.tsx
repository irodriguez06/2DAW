import { Link } from "react-router";

const Admin = () => {
    return (
        <main>
            <h2>Admin</h2>
            <Link to="/SongManagement">Gestió de cançons</Link>
            <br />
            <Link to="/PlaylistManagement">Gestió de playlists</Link>
            <br />
            <Link to="/ArtistManagement">Gestió d'artistes</Link>
            <br />
            <Link to="/UserManagement">Gestió d'usuaris</Link>
            <br />
            <Link to="/HistoryManagement">Historial global</Link>
            <br />
            <Link to="/">Tornar</Link>
        </main>
    );
};

export default Admin;
