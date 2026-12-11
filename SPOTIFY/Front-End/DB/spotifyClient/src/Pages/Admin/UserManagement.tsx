import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ENV } from "../../Config/env";

interface GETUser {
    id: string;
    email: string;
    country: string;
}

const UserManagement = () => {
    const [users, setUsers] = useState<GETUser[]>([]);

    async function carregarDadesUser(): Promise<void> {
        const resposta = await fetch(`${ENV.API_BASE_URL}/users`);
        const listUser: GETUser[] = await resposta.json() as GETUser[];
        setUsers(listUser);
    }

    useEffect(() => {
        void carregarDadesUser();
    }, []);

    return (
        <main>
            <h2>Gestió d'usuaris</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.email} - {user.country}
                    </li>
                ))}
            </ul>
            <Link to="/Admin">Tornar a Admin</Link>
        </main>
    );
};

export default UserManagement;
