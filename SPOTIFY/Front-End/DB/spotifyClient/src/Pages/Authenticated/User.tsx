import { Link } from "react-router";

const User = () => {
    return (
        <main>
            <h2>User</h2>
            <Link to="/Play">Reproductor</Link>
            <br />
            <Link to="/Profile">Perfil</Link>
            <br />
            <Link to="/Playlists">Playlists</Link>
            <br />
            <Link to="/">Tornar</Link>
        </main>
    );
};

export default User;
