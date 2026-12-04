import { useState } from 'react';
import AccommodationCard from './AccommodationCard';
import { accommodationGroups } from '../data/accommodations';
import '../styles/accommodation.css';

const filters = [
  { id: 'all', label: 'All' },
  { id: 'tent-camping', label: 'Tent Camping' },
  { id: 'private-stays', label: 'Private Accommodation' },
  { id: 'family-packages', label: 'Family Packages' },
];

function AccommodationSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const visibleGroups = accommodationGroups.filter(
    (group) => activeFilter === 'all' || group.id === activeFilter
  );
  const visibleAccommodations = visibleGroups.flatMap((group) =>
    group.items.map((item) => ({ ...item, category: group.title }))
  );

  return (
    <section className="accommodation-section" id="accommodations">
      <div className="accommodation-container">
        <div className="accommodation-section-heading">
          <span className="accommodation-eyebrow">Stay with us</span>
          <h2>Find your place in nature</h2>
          <p>
            From pitching your own tent to reserving a private cabin or a
            20-guest family package, compare overnight rates below.
          </p>
        </div>

        <div className="accommodation-filters" role="group" aria-label="Filter accommodations">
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

        <div className="accommodation-grid">
          {visibleAccommodations.map((accommodation) => (
            <AccommodationCard
              key={accommodation.id}
              accommodation={accommodation}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AccommodationSection;
