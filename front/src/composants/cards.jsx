function Cards(props) {
  return (
    <main className="main">
      <section className="cards-container">
        {props.logements.map((logement) => (
          <article
            className="card"
            key={logement.id}
            style={{ backgroundImage: `url(${logement.cover})` }}
          >
            <div className="card-gradient"></div>
            <h2 className="card-title">{logement.title}</h2>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Cards;
