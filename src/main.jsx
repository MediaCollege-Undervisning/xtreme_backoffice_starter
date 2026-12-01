import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Globale styles importeres ÉN gang her - så gælder de i hele appen.
import "./index.css";

/* main.jsx - indgangen til hele appen.

   Opgave:
   - Mens I bygger komponenterne (OPGAVER.md afsnit 2), så sæt dem ind under <h1>
     for at se og teste dem med forskellige props. Fjern dem igen, når routingen virker.
   - Erstat <h1> nedenfor med jeres routing (se Routes.jsx).
   - Pak <AuthProvider> uden om, når I når til login.
   - Importér "react-toastify/dist/ReactToastify.css", når I tager toasts i brug. */
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <h1>Xtreme Fitness backoffice</h1>
  </StrictMode>,
);
