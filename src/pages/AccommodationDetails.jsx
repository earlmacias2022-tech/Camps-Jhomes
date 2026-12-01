import { useParams } from 'react-router-dom';

function AccommodationDetails() {
  const { id } = useParams();

  return (
    <div>
      <h1>Accommodation Details</h1>
      <p>Accommodation ID: {id}</p>
    </div>
  );
}

export default AccommodationDetails;