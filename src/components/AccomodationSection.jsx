import AccommodationCard from './AccommodationCard';
import { accommodationGroups } from '../data/accommodations';
import '../styles/accommodation.css';

function AccommodationSection() {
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

        <div className="accommodation-groups">
          {accommodationGroups.map((group) => (
            <div className="accommodation-group" key={group.id}>
              <div className="accommodation-group-heading">
                <h3>{group.title}</h3>
                <p>{group.description}</p>
              </div>

              <div className="accommodation-grid">
                {group.items.map((accommodation) => (
                  <AccommodationCard
                    key={accommodation.id}
                    accommodation={accommodation}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AccommodationSection;
