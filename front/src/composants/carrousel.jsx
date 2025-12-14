import { useState } from "react";

function Carrousel({ pictures, title, location }) {
  const [index, setIndex] = useState(0);

  if (!pictures || pictures.length === 0) {
    return null;
  }

  const next = () => {
    setIndex((prev) =>
      prev === pictures.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setIndex((prev) =>
      prev === 0 ? pictures.length - 1 : prev - 1
    );
  };


  return (
    <section className="carrousel-container">
      <div className="carrousel">
        <img className="arrow arrow-left" src="../images/arrow-left.png" alt="left arrow" onClick={prev} />

        <img src={pictures[index]} alt={`photo ${index + 1}`} className="carrousel-image" />

        <img className="arrow arrow-right" src="../images/arrow-right.png" alt="right arrow" onClick={next} />
        {pictures.length > 1 && (
          <p className="carrousel-counter">
            {index + 1}/{pictures.length}
          </p>
        )}
      </div>
      <div className="carrousel-texts">
        <h1 className="carrousel-title">{title}</h1>
        <p className="carrousel-description">{location}</p>
      </div>
    </section>
  );
}

export default Carrousel;
