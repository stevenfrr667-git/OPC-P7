function Host({ picture, name }) {
  return (
    <div className="host-container">
      <img className="host-picture" src={picture} alt={name} />
      <span className="host-name">{name}</span>
    </div>
  );
}

export default Host;
