/* Alert - besked-boks over en formular eller liste (fx "Udfyld de markerede felter").

   Opgave:
   - Props: variant ("error", "success" ...) og children.
   - Grundklassen .alert + en klasse for varianten:
     className={`${styles.alert} ${styles[variant]}`}

   Styling er klar i alert.module.css:
     import styles from "./alert.module.css";
   Klasser: alert, icon, error, success, warning */
