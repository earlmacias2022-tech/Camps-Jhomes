import { useEffect, useState } from 'react';
import AccommodationCard from './AccommodationCard';
import { accommodationCategories } from '../data/accommodationCategories';
import { getAccommodationImage } from '../data/accommodationImages';
import { accommodationImageUrl, getPublicAccommodations } from '../services/accommodations';
import '../styles/accommodation.css';

const filters = [
  { id: 'all', label: 'All stays' },
  ...accommodationCategories.map((category) => ({
    id: category.id,
    label: category.title,
  })),
];

function AccommodationSection({ onInquire }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [accommodations, setAccommodations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isMounted = true;
    getPublicAccommodations()
      .then((items) => {
        if (isMounted) setAccommodations(items);
      })
      .catch(() => {
        if (isMounted) setLoadError('Accommodations are temporarily unavailable. Please try again later.');
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const visibleAccommodations = accommodations
    .filter((item) => activeFilter === 'all' || item.category === activeFilter)
    .map((item) => {
      const category = accommodationCategories.find((entry) => entry.id === item.category);
      const photos = (item.images ?? []).map((photo) => ({
        id: photo.id,
        src: accommodationImageUrl(item.id, item.updatedAt, photo.id),
      }));
      const capacity = item.minGuests == null || item.maxGuests == null
        ? ''
        : item.minGuests === item.maxGuests
          ? `${item.minGuests} guests`
          : `${item.minGuests}–${item.maxGuests} guests`;

      return {
        ...item,
        groupId: item.category,
        category: category?.title || 'Accommodation',
        image: photos[0]?.src || getAccommodationImage(item.imageKey),
        images: photos,
        capacity,
        priceUnit: item.pricingBasis,
        extraCharge: item.extraGuestPrice == null
          ? ''
          : `+ ₱${Number(item.extraGuestPrice).toLocaleString('en-PH')} per additional guest`,
      };
    });

  return (
    <section
      className="accommodation-section"
      id="accommodations"
      aria-labelledby="accommodations-heading"
    >
      <div className="accommodation-container">
        <div className="accommodation-top">
          <div className="accommodation-section-heading">
            <h2 id="accommodations-heading">Find your place in nature</h2>
            <p>
              From pitching your own tent to reserving a private cabin or a
              20-guest family package, compare overnight rates below.
            </p>
          </div>

          <div
            className="accommodation-filters"
            role="group"
            aria-label="Filter accommodations"
          >
            {filters.map((filter) => (
              <button
                className={`accommodation-filter ${activeFilter === filter.id ? 'is-active' : ''}`}
                type="button"
                key={filter.id}
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading ? (
          <p className="accommodation-catalog-message" role="status">Loading accommodations…</p>
        ) : loadError ? (
          <p className="accommodation-catalog-message" role="alert">{loadError}</p>
        ) : visibleAccommodations.length === 0 ? (
          <p className="accommodation-catalog-message">
            {accommodations.length === 0
              ? 'Accommodation options will be listed here soon.'
              : 'No accommodations are listed in this category yet.'}
          </p>
        ) : (
          <div className={`accommodation-grid ${visibleAccommodations.length === 1 ? 'is-single' : ''}`}>
            {visibleAccommodations.map((accommodation) => (
              <AccommodationCard
                key={accommodation.id}
                accommodation={accommodation}
                onInquire={onInquire}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AccommodationSection;
