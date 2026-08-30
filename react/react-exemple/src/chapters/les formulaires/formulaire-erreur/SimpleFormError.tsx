import { useState } from "react";
import ReturnBack from "../../../ReturnBack";

function FormError() {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (form.email === "") {
      setError("L'email est obligatoire");
      return;
    }
    if (form.name === "") {
      setError("Le nom est obligatoire");
      return;
    }
    if (form.name.length != 6) {
      console.log(form.name);
      setError("Le nom doit faire 6 caractères");
      return;
    }

    // Soumettre le formulaire
  }
  return (
    <>
      <ReturnBack />
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        <button type="submit">S'inscrire</button>
      </form>

      {error && <p>{error}</p>}
      {form.name.length == 0 || form.email.length == 0 ? (
        <p>Merci de remplire le formulaire pour afficher les infos</p>
      ) : (
        <>
          <p>name: {form.name}</p>
          <p>email : {form.email}</p>
        </>
      )}
    </>
  );
}

export default FormError;
