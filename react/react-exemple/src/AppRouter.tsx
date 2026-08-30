import { Routes, Route } from "react-router-dom";
import ContextLayout from "./chapters/les-contextes/creer-un-contexte/context-layout";
import Home from "./Home";
import SimpleForm from "./chapters/les formulaires/formulaire-simple/SimpleForm";
import UpdateContextLayout from "./chapters/les-contextes/modifier-la-valeur-dun-contexte/context-layout";
import FormError from "./chapters/les formulaires/formulaire-erreur/SimpleFormError";
import LoginForm from "./chapters/les formulaires/react-hook-form/LoginForm";
import ZodForm from "./chapters/les formulaires/formulaire-zod/ZodForm";
import FetchUsers from "./chapters/les-api/appel-dapi/FetchUsers";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create-context" element={<ContextLayout />} />
      <Route path="/update-context-value" element={<UpdateContextLayout />} />

      <Route path="/simple-form" element={<SimpleForm />} />
      <Route path="/simple-form-error" element={<FormError />} />
      <Route path="/react-hook-form" element={<LoginForm />} />
      <Route path="/zod-form" element={<ZodForm />} />

      <Route path="/api-call" element={<FetchUsers />} />
    </Routes>
  );
}

export default AppRoutes;
