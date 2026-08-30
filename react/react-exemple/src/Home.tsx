import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <h1>Exemple react</h1>
      <nav>
        <ul>
          <li>
            Les contextes
            <ul>
              <li>
                <Link to="/create-context">Créer un contexte</Link>
              </li>
              <li>
                <Link to="/update-context-value">
                  Modifier la valeur d'un contexte
                </Link>
              </li>
            </ul>
          </li>
          <li>
            Les formulaire
            <ul>
              <li>
                <Link to="/simple-form">Un formulaire simple</Link>
              </li>
              <li>
                <Link to="/simple-form-error">
                  Gérer les erreur d'un formulaire
                </Link>
              </li>
              <li>
                <Link to="/react-hook-form">
                  Formulaire avec React-hook-form
                </Link>
              </li>
              <li>
                <Link to="/zod-form">
                  Formulaire avec React-hook-form et Zod
                </Link>
              </li>
            </ul>
          </li>
          <li>
            Les appel d'api
            <ul>
              <li>
                <Link to="/api-call">Requête d'api simple</Link>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </>
  );
}

export default Home;
