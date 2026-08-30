import { useForm } from "react-hook-form";
import ReturnBack from "../../../ReturnBack";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./zod.schema";

type FormData = {
  email: string;
  password: string;
};

function ZodForm() {
  const {
    register, // Pour enregistrer et récupérer les champs d’un formulaire par nom
    handleSubmit, // Gérer la soumission du formulaire
    formState: { errors }, // Récupère les erreurs de validation
  } = useForm<FormData>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(data) {
    console.log(data);
    // appel à l'API ici
  }

  return (
    <>
      <ReturnBack />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Email</label>
          <input
            type="email"
            {...register("email", { required: "L'email est obligatoire" })}
          />

          {errors.email && <p>{errors.email.message}</p>}
        </div>

        <div>
          <label>Mot de passe</label>

          <input
            type="password"
            {...register("password", {
              required: "Le mot de passe est obligatoire",
            })}
          />

          {errors.password && <p>{errors.password.message}</p>}
        </div>

        <button type="submit"> Se connecter </button>
      </form>
    </>
  );
}

export default ZodForm;
