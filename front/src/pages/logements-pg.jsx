import Header from "../composants/header";
import Footers from "../composants/footer";
import Carrousel from "../composants/carrousel";
import TagName from "../composants/tag";
import Host from "../composants/host";
import Article from "../composants/article";
import logements from "../logement.json";
import Rating from "../composants/rating";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Logements() {
  const { id } = useParams();
  const navigate = useNavigate();

  const logement = logements.find((l) => l.id === id);

  useEffect(() => {
    if (!logement) {
      navigate("/err404", { replace: true });
    }
  }, [logement, navigate]);

  if (!logement) return null; 
  return (
    <div className="logements-page">
      <Header />
      <Carrousel pictures={logement.pictures} title={logement.title} location={logement.location} />
      <div className="logement-top">
        <div className="tags-list">
          {logement.tags.map((tag) => (
            <TagName key={tag} text={tag} />
          ))}
        </div>
        <div className="logement-host-and-raiting-container">
          <Host picture={logement.host.picture} name={logement.host.name} />
          <Rating rating={logement.rating} />
        </div>
      </div>
      <div className="logement-pannels">
        <Article title="Description" text={logement.description} />
        <Article title="Équipements" text={
          <ul className="equipments-list"> 
          {logement.equipments.map((equipment, index) => (
            <li key={index}>{equipment}</li>
            ))}
          </ul>}
          />
      </div>
      <Footers text="© 2020 Kasa. All rights reserved" />
    </div>
  );
}
export default Logements;