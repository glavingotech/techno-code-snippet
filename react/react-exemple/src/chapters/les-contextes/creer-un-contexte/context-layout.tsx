import ReturnBack from "../../../ReturnBack";
import Header from "./Header";
import Main from "./Main";
import { UserContext } from "./UserContext";

function ContextLayout() {
  const user = {
    name: "Alice",
    role: "admin",
  };

  return (
    <>
      <ReturnBack />
      <UserContext.Provider value={user}>
        <Header />
        <Main />
      </UserContext.Provider>
    </>
  );
}

export default ContextLayout;
