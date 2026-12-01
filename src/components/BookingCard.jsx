
function BookingCard(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>{props.description}</p>
      <h3>₱{props.price} / night</h3>
    </div>
  );
}

export default BookingCard;
