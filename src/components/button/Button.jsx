/* Button - genbrugelig knap fra Figma (Komponenter > Button).

   Opgave:
   - Props: children, variant ("primary", "outline", "ghost", "danger", "small", "smallDanger"), type og ...rest.
   - Grundklassen .button + en klasse for varianten:
     className={`${styles.button} ${styles[variant]}`}
   - Får knappen en "to"-prop, så vis et <Link> i stedet for en <button>.
     Den skal bruges på 404-siden (opgave 2.3). <Link> virker først, når routeren er sat op (opgave 2.2).

   Styling er klar i button.module.css:
     import styles from "./button.module.css";
   Klasser: button, fullWidth, primary, outline, ghost, danger, small, smallDanger */
