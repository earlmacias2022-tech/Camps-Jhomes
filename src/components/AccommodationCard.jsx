function AccommodationCard({ accommodation }) {
  const {
    name,
    description,
    price,
    priceUnit,
    capacity,
    extraCharge,
    image,
  } = accommodation;

  return (
    <article className="accommodation-card">
      {image && (
        <div className="accommodation-image">
          <img src={image} alt={name} loading="lazy" />
        </div>
      )}

      <div className="accommodation-content">
        <div className="accommodation-header">
          <h4 className="accommodation-name">{name}</h4>
          <div className="accommodation-price">
            <strong className="tabular-nums">
              ₱{price.toLocaleString('en-PH')}
            </strong>
            <span>{priceUnit}</span>
          </div>
        </div>

        <p className="accommodation-description">{description}</p>

        {(capacity || extraCharge) && (
          <div className="accommodation-details">
            {capacity && <span>{capacity}</span>}
            {extraCharge && <span>{extraCharge}</span>}
          </div>
        )}
      </div>
    </article>
  );
}

export default AccommodationCard;
