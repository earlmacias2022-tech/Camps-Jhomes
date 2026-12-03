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
      <div className="accommodation-image">
        {image ? (
          <img src={image} alt={name} loading="lazy" />
        ) : (
          <div className="accommodation-image-placeholder">
            <span>Camp J Homes</span>
            <small>Photo coming soon</small>
          </div>
        )}
      </div>

      <div className="accommodation-content">
        <h3 className="accommodation-name">{name}</h3>
        <p className="accommodation-description">{description}</p>

        {(capacity || extraCharge) && (
          <div className="accommodation-details">
            {capacity && <span>{capacity}</span>}
            {extraCharge && <span>{extraCharge}</span>}
          </div>
        )}

        <div className="accommodation-price">
          <strong>₱{price.toLocaleString('en-PH')}</strong>
          <span>{priceUnit}</span>
        </div>
      </div>
    </article>
  );
}

export default AccommodationCard;
