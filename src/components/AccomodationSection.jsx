import AccommodationCard from './AccommodationCard';
import { accommodationGroups } from '../data/accommodations';
import '../styles/accommodation.css';

function AccommodationSection() {
  return (
    <section className="accommodation-section" id="accommodations">
      <div className="accommodation-section-heading">
        <span className="accommodation-eyebrow">STAY WITH US</span>
        <h2>Find Your Place in Nature</h2>
        <p>
          Whether you are visiting with family or looking for a simple camping
          experience, there is a place for you at Camp J Homes.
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
    </section>
  );
}

export default AccommodationSection;
