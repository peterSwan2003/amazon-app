import { useAuth } from "../context/GlobalState";
import starIcon from "../images/starIcon.jpg";
import "./Product.css";
const Product = ({ id, image, price, rating, title }) => {
  const { dispatch } = useAuth();
  const AddToBasket = () => {
    dispatch({
      type: "ADD_TO_BASKET",
      item: {
        id: id,
        price: price,
        title: title,
        rating: rating,
        image: image,
      },
    });
  };
  return (
    <div className="product">
      <div className="info">
        <p>{title}</p>
        <p className="product-price">
          <small>$</small>
          <strong>{price}</strong>
        </p>
      </div>
      <div className="product-rating">
        {Array(rating)
          .fill()
          .map((_, i) => (
            <p key={i}>
              <img src={starIcon} alt="starIcon" />
            </p>
          ))}
      </div>
      <img src={image} alt="product" height={"200"} />
      <br />
      <button onClick={AddToBasket}>Add To Basket</button>
    </div>
  );
};

export default Product;
