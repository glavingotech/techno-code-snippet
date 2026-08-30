import { useEffect, useState } from "react";
import ReturnBack from "../../../ReturnBack";

function FetchUsers() {
  const [users, setUsers] = useState([]);

  async function getUsers() {
    const response = await fetch("https://rickandmortyapi.com/api/character");
    const data = await response.json();

    setUsers(data.results);
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <>
      <ReturnBack />
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </>
  );
}
export default FetchUsers;
