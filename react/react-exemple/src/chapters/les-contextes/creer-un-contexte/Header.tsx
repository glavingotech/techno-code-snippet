import { useContext } from "react";
import { UserContext } from "./UserContext";

function Header() {
  const user = useContext(UserContext);
  return <p>I'm the header, hello {user.name}</p>;
}

export default Header;
