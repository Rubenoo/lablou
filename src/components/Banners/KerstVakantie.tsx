import "./styles.scss";
import React from "react";

const KerstVakantie: React.FunctionComponent = () => {
  return (
    <p className="vakantie-banner" role="status">
      Let op: van 21 december t/m 4 januari is Lab Lou gesloten voor flexwerken.
      Vragen? Mail naar <a href="mailto:hallo@lablou.nl">hallo@lablou.nl</a>.
      Fijne feestdagen!
    </p>
  );
};
export default KerstVakantie;
