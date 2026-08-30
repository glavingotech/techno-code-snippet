import { BrowserRouter, Link } from "react-router-dom";
import "./App.css";
import AppRoutes from "./AppRouter";
import Home from "./Home";

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
