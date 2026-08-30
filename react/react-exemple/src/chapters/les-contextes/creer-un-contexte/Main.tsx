import { useContext } from "react";
import { UserContext } from "./UserContext";

function Main() {
  const user = useContext(UserContext);
  return <p>I'm the main, hello {user.name}</p>;
}

export default Main;
