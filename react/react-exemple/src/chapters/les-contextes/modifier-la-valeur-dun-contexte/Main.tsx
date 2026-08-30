import { useContext } from "react";
import { UserContext } from "./UserContext";

function Main() {
  const context = useContext(UserContext);
  return <p>I'm the main, hello {context.user?.name}</p>;
}

export default Main;
