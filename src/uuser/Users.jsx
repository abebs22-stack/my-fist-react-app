import { useState, useEffect } from "react";
import axios from "axios";

export const Users = () => {
    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const response = await axios.get("https://jsonplaceholder.typicode.com/users");

                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }

                const data = await response.json();
                setUsers(data);

            } catch (err) {
                setError("Error fetching data. Please check your internet connection.");
            } finally {
                setLoading(false);
            }
        };

        fetchData(); // ✅ CALL the function
    }, []);

    return (
        <>
            <h1>Users</h1>

            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}

            <ul>
                {users.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </>
    );
};