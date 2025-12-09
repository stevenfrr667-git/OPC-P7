import Banner from "../composants/banner";
import Header from "../composants/header";
import Footers from "../composants/footer";
import Article from "../composants/article";




function APropos() {
  return (
    <div className="apropos-page">

      <Header />

      <Banner image="../images/bg-image-a-propos.png" />

      <Article text="Fiabilité" />
      <Article text="Respect" />
      <Article text="Service" />
      <Article text="Sécurité" />

      <Footers text="© 2020 Kasa. All rights reserved" />
    </div>
  );
}

export default APropos;
