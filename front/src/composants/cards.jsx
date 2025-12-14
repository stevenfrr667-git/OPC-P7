import { Link } from "react-router-dom";

function Cards(props) {
  return (
    <main className="main">
      <section className="cards-container">
        {props.logements.map((logement) => (
          <Link to={`/logements/${logement.id}`} key={logement.id} style={{ textDecoration: 'none' }}>
          <article 
            className="card"
            key={logement.id}
            style={{ backgroundImage: `url(${logement.cover})` }}
          >
            <div className="card-gradient"></div>
            <h2 className="card-title">{logement.title}</h2>
          </article>
          </Link>
        ))}
      </section>
    </main>
  );
}

export default Cards;
