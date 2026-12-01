/* Button - genbrugelig knap fra Figma (Komponenter > Button).

   Opgave:
   - Props: children, variant ("primary", "outline", "ghost", "danger", "small", "smallDanger"), type og ...rest.
   - Grundklassen .button + en klasse for varianten:
     className={`${styles.button} ${styles[variant]}`}
   - Ekstra: får knappen en "to"-prop, så vis et <Link> i stedet for en <button>.

   Styling er klar i button.module.css:
     import styles from "./button.module.css";
   Klasser: button, fullWidth, primary, outline, ghost, danger, small, smallDanger */
