import { Link } from 'react-router-dom';
import '../styles/homepage.css'

function AccommodationCard(props) {
  return (
    <div className="accommodation-card">
      <div className="accommodation-image">
        {props.image && <img src={`/accommodations/${props.image}`} alt={props.name} />}
      </div>
      <div className="accommodation-content">
        <Link to={`/accommodations/${props.id}`} className="accommodation-link">
          <h3>{props.name}</h3>
        </Link>
        <p className="accommodation-description">{props.description}</p>
        <div className="accommodation-price">
          <span>₱{props.price} / night</span>
        </div>
      </div>
    </div>
  );
}

export default AccommodationCard;