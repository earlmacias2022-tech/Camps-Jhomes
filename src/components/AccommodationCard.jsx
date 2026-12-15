import { useState } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, UsersIcon } from './Icons';

function AccommodationCard({ accommodation, onInquire }) {
  const {
    name,
    category,
    groupId,
    description,
    price,
    priceUnit,
    capacity,
    extraCharge,
    image,
    images = [],
    imagePosition,
  } = accommodation;
  const photos = images.length ? images : image ? [{ src: image }] : [];
  const [photoIndex, setPhotoIndex] = useState(0);
  const activePhoto = photos[photoIndex % Math.max(photos.length, 1)];

  const subject = groupId === 'family-packages' ? 'family-package' : 'accommodation';
  const headingLabel =
    groupId === 'family-packages' && capacity ? `${name} · ${capacity}` : name;

  function handleInquireClick() {
    if (!onInquire) return;

    const rateText = `₱${price.toLocaleString('en-PH')} ${priceUnit}`;
    const detailText = [capacity, extraCharge].filter(Boolean).join(', ');
    const message = detailText
      ? `Hi Camp J Homes, I would like to inquire about ${name} (${rateText} · ${detailText}).`
      : `Hi Camp J Homes, I would like to inquire about ${name} (${rateText}).`;

    onInquire({
      subject,
      label: `${name}${capacity ? ` — ${capacity}` : ''}`,
      message,
    });
  }

  return (
    <article
      className="accommodation-card"
    >
      <div className="accommodation-image">
        {activePhoto ? (
          <img
            src={activePhoto.src}
            alt={`${headingLabel} at Camp J Homes`}
            loading="lazy"
            style={imagePosition ? { objectPosition: imagePosition } : undefined}
          />
        ) : (
          <div className="accommodation-image-placeholder">No photo available</div>
        )}
        {photos.length > 1 && (
          <div className="accommodation-image-controls" aria-label={`${photos.length} photos`}>
            <button
              type="button"
              aria-label="Show previous photo"
              onClick={() => setPhotoIndex((current) => (current - 1 + photos.length) % photos.length)}
            >
              <ArrowLeftIcon size={15} />
            </button>
            <span>{photoIndex + 1} / {photos.length}</span>
            <button
              type="button"
              aria-label="Show next photo"
              onClick={() => setPhotoIndex((current) => (current + 1) % photos.length)}
            >
              <ArrowRightIcon size={15} />
            </button>
          </div>
        )}
      </div>

      <div className="accommodation-content">
        <div className="accommodation-body">
          <div className="accommodation-meta-top">
            <span className="accommodation-category">{category}</span>
            <div className="accommodation-price">
              <strong className="tabular-nums">
                ₱{price.toLocaleString('en-PH')}
              </strong>
              <span>{priceUnit}</span>
            </div>
          </div>

          <h3 className="accommodation-name">{headingLabel}</h3>
          <p className="accommodation-description">{description}</p>
        </div>

        <div className="accommodation-footer">
          <dl className="accommodation-specs">
            {capacity && (
              <div className="accommodation-spec-item">
                <dt>Capacity</dt>
                <dd className="accommodation-spec">
                  <UsersIcon size={15} />
                  <span>{capacity}</span>
                </dd>
              </div>
            )}
            {!capacity && (
              <div className="accommodation-spec-item">
                <dt>Tent setup</dt>
                <dd className="accommodation-spec">Bring your own tent</dd>
              </div>
            )}
            {extraCharge && (
              <div className="accommodation-spec-item">
                <dt>Additional charge</dt>
                <dd className="accommodation-extra tabular-nums">
                  {extraCharge}
                </dd>
              </div>
            )}
          </dl>

          {onInquire && (
            <button
              type="button"
              className="accommodation-inquire"
              onClick={handleInquireClick}
            >
              <span>Inquire about stay</span>
              <ArrowRightIcon size={15} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default AccommodationCard;
