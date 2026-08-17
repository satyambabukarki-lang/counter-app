function Card({ image, title, description }) {
  return (
    <div className="card">
      <img
        src={image}
        alt={title}
        className="card-image"
      />

      <div className="card-content">
        <h2>{title}</h2>

        <p>{description}</p>

        <button>Learn More</button>
      </div>
    </div>
  );
}

export default Card;