function Rating({ rating }) {
  return (
    <div className="rating">
      {[1, 2, 3, 4, 5].map((num) => (
        <span
          key={num}
          className={num <= rating ? "star star--full" : "star star--empty"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default Rating;
