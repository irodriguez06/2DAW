import { Link } from "react-router";
import { getUser } from "../../Config/user";

const Profile = () => {
    return (
        <main>
            <h2>Perfil de {getUser()}</h2>
            <Link to="/User">Tornar a User</Link>
        </main>
    );
};

export default Profile;
