function Rating({ rating }) {
  const maxStars = 5;
  const stars = [];

  for (let i = 1; i <= maxStars; i++) {
    stars.push(
      <i
        key={i}
        className={i <= rating ? "fa-solid fa-star star filled" : "fa-solid fa-star star"}
      ></i>
    );
  }

  return <div className="rating">{stars}</div>;
}

export default Rating;
