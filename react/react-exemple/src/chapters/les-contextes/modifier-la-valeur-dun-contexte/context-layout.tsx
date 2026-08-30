import ReturnBack from "../../../ReturnBack";
import Header from "./Header";
import Main from "./Main";
import UserProvider from "./UserProvider";

function UpdateContextLayout() {
  return (
    <>
      <ReturnBack />
      <UserProvider>
        <Header />
        <Main />
      </UserProvider>
    </>
  );
}

export default UpdateContextLayout;
