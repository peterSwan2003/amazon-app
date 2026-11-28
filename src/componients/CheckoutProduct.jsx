import { useAuth } from "../context/GlobalState";
import starIcon from "../images/starIcon.jpg";
import "./CheckoutPrduct.css";
const CheckoutPrduct = ({ id, image, price, rating, title }) => {
  const { dispatch } = useAuth();
  const removeFromBasket = () => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      id: id,
    });
  };
  return (
    <div className="checkoutProduct">
      <img
        className="checkoutProduct-image"
        src={image}
        alt="chickout Product"
      />
      <div className="chickoutProduct-info">
        <p className="chickoutProduct-title">{title}</p>
        <p className="chickoutProduct-price">
          <small>$</small>
          <strong>{price}</strong>
        </p>
        <div className="chickoutProduct-rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <p key={i}>
                <img src={starIcon} alt="starIcon" />
              </p>
            ))}
        </div>
        <button onClick={removeFromBasket}>remove from Basket</button>
      </div>
    </div>
  );
};

export default CheckoutPrduct;
