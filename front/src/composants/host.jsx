function Host({ picture, name }) {
  return (
    <div className="host-container">
      <span className="host-name">{name}</span>
      <img className="host-picture" src={picture} alt={name} />
    </div>
  );
}

export default Host;
