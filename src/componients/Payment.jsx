import { Link } from "react-router-dom";
import CheckoutPrduct from "./CheckoutProduct";
import CurrencyFormat from "react-currency-format";
import { getBasketTotal } from "../context/AppReducer";
import { useAuth } from "../context/GlobalState";
import "./Payment.css";
const Payment = ({ id }) => {
  const { basket, user, dispatch } = useAuth();
  const bayNow = () => {
    dispatch({
      type: "EMPTY_BASKET",
      id: id,
    });
  };
  return (
    <div className="payment">
      <div className="payment-container">
        <h1>
          Checkout (<Link to="/checkout">{basket.length}</Link> products)
        </h1>
        <div className="payment-section">
          <div className="payment-title">
            <h3>Delivery Address</h3>
          </div>
          <div className="payment-address">
            <p>{user?.email || " no user logged in"}</p>
            <p>Hama-Syria</p>
          </div>
        </div>
        <div className="payment-section">
          <div className="payment-title">
            <h3>Review items and Delivery</h3>
          </div>
          <div className="payment-items">
            {basket.map((item) => (
              <CheckoutPrduct
                key={item.id}
                id={item.id}
                title={item.title}
                image={item.image}
                price={item.price}
                rating={item.rating}
              />
            ))}
          </div>
        </div>
        <div className="payment-section">
          <h3>Payment Methoud</h3>
          <div className="payment-details">
            <form>
              <div className="payment-priceContainer">
                Order Total:
                <CurrencyFormat
                  decimalScale={2}
                  fixedDecimalScale={true}
                  value={getBasketTotal(basket)}
                  displayType={"text"}
                  thousandSeparator={true}
                  prefix={"$"}
                />{" "}
              </div>{" "}
              <button type="button" onClick={bayNow}>
                buy now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
