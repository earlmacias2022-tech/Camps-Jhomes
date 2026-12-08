import { useState } from 'react';
import AccommodationCard from './AccommodationCard';
import { accommodationGroups } from '../data/accommodations';
import '../styles/accommodation.css';

const filters = [
  { id: 'all', label: 'All stays' },
  { id: 'tent-camping', label: 'Tent camping' },
  { id: 'private-stays', label: 'Private stays' },
  { id: 'family-packages', label: 'Family packages' },
];

function AccommodationSection({ onInquire }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleGroups = accommodationGroups.filter(
    (group) => activeFilter === 'all' || group.id === activeFilter
  );

  const visibleAccommodations = visibleGroups.flatMap((group) =>
    group.items.map((item) => ({
      ...item,
      groupId: group.id,
      category: group.title,
    }))
  );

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

        <div
          className={`accommodation-grid ${
            visibleAccommodations.length === 1 ? 'is-single' : ''
          }`}
        >
          {visibleAccommodations.map((accommodation) => (
            <AccommodationCard
              key={accommodation.id}
              accommodation={accommodation}
              featured={accommodation.groupId === 'tent-camping'}
              onInquire={onInquire}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AccommodationSection;
