import { useState } from "react";
import ReturnBack from "../../../ReturnBack";

function SimpleForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });
  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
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
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <button type="submit">S'inscrire</button>
      </form>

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

export default SimpleForm;
