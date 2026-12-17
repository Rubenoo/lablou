import "./styles.scss";
import React from "react";

const KerstVakantie: React.FunctionComponent = () => {
  return (
    <p className="vakantie-banner" role="status">
      🎄 Fijne feestdagen! Van 21 december t/m 4 januari is Lab Lou gesloten
      voor flexwerken. Vragen? We helpen je graag via{" "}
      <a href="mailto:hallo@lablou.nl">hallo@lablou.nl</a> ✨
    </p>
  );
};
export default KerstVakantie;
