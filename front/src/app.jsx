import logements from "./logement.json";
import Banner from "./composants/banner";
import Cards from "./composants/cards";
import Footers from "./composants/footer";
import Header from "./composants/header";

function App() {
  return (
    <div className="app">
      <Header />
      <Banner text="Chez vous, partout et ailleurs" image="../images/bg-image.png" />
      <Cards logements={logements} />
      <Footers text="© 2020 Kasa. All rights reserved" />
    </div>
  );
}

export default App;
