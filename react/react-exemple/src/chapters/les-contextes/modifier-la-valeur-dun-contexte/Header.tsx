import { use, useContext } from "react";
import { UserContext } from "./UserContext";

function Header() {
  const { user, login, logout } = useContext(UserContext);
  return (
    <>
      <p>I'm the header, hello {user?.name}</p>
      {user?.name ? (
        <button
          onClick={() => {
            logout();
          }}
        >
          Déconnexion
        </button>
      ) : (
        <button
          onClick={() => {
            login({ name: "alice" });
          }}
        >
          Connexion
        </button>
      )}
    </>
  );
}

export default Header;
