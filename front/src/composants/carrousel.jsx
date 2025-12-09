import React, { useState } from "react";

function Carrousel({ pictures }) {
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
        <img src={pictures[index]} alt={`photo ${index + 1}`} className="carrousel-image" />

        {pictures.length > 1 && (
            <p className="carrousel-counter">
              {index + 1}/{pictures.length}
            </p>
        )}
      </div>
    </section>
  );
}

export default Carrousel;
