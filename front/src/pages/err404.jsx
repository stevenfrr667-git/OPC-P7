
import Header from "../composants/header";
import Footers from "../composants/footer";
import { Link as Links } from "react-router-dom";

function Err404() {
  return (
    <div className="err404-page">
    <Header />
      <div className="err404-content">
        <h1 className="err404-title">404</h1>
        <p className="err404-text">Oups! La page que vous demandez n'existe pas.</p>
        <Links to="/" className="err404-link">Retourner sur la page d'accueil</Links>
      </div>
      
    <Footers text="© 2020 Kasa. All rights reserved" />
    </div>
  );
}
export default Err404;