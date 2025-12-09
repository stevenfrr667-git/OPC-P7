import Header from "../composants/header";
import Footers from "../composants/footer";
import Carrousel from "../composants/carrousel";
import TagName from "../composants/tag";
import Host from "../composants/host";
import Article from "../composants/article";
import logements from "../logement.json";
import Rating from "../composants/rating";

function Logements() {
  const logement = logements[0];
  return (
    <div className="logements-page">
      <Header />
      <Carrousel pictures={logement.pictures} title={logement.title} description={logement.description} />
      <div className="logement-top">
        <div className="tags-list">
          {logement.tags.map((tag) => (
            <TagName key={tag} text={tag} />
          ))}
        </div>
        <div className="logement-host-and-raiting-container">
        <Host picture={logement.host.picture} name={logement.host.name} />
        <Rating />
        </div>
      </div>
      <div className="logement-pannels">
      <Article title="Description" text="A cozy loft located in the heart of Paris, offering a unique experience along the Canal Saint-Martin. Perfect for couples or solo travelers looking to explore the city." />
      <Article title="Equipments" text="Wi-Fi, Kitchen, Heating, Washing Machine, Dryer, Dishwasher" />
      </div>
      <Footers text="© 2020 Kasa. All rights reserved" />
    </div>
  );
}
export default Logements;