/* BlogForm - ÉN formular til både opret og ret blog.

   Opgave:
   - Ved ret: find id i adressen, og hent blogindlægget (GET /blog/:id).
   - Felter: titel, forfatter, tekst og billede (react-hook-form + yup).
   - Send som FormData (billedet under "image"): POST /blog ved opret, PUT /blog ved ret.
   - Tilbage til listen, når den er gemt, og vis en toast.

   Styling er klar i formPage.module.css:
     import styles from "../formPage.module.css";
   Klasser: form, columns, card, narrow, buttons */
