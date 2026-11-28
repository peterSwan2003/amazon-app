import { useAuth } from "../context/GlobalState";
import logo from "../images/header-Logo.png";
import searchIcone from "../images/searchIcon.jpg";
import shoppingCart from "../images/shppingCart.jpg";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import "./Header.css";
const Header = () => {
  const { user, basket, search, setSearch } = useAuth();
  const navigate = useNavigate();

  const handleAuthentication = () => {
    if (user) {
      signOut(auth);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="header">
      <Link to="/">
        <img className="header-logo" src={logo} alt="header-logo" />
      </Link>
      <div className="header-search">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="header-searcInput"
          type="text"
        />
        <img src={searchIcone} alt="search" />
      </div>
      <div className="header-nav">
        <Link to={!user && "/login"}>
          <div onClick={handleAuthentication} className="header-option">
            <span className="header-optionLineOne">
              Hello, {user ? user.email : "Guest "}
            </span>
            <span className="header-optionLineTwo">
              {user ? "Sign Out" : "Sign In"}
            </span>
          </div>
        </Link>
        <Link to="/orders">
          <div className="header-option">
            <span className="header-optionLineOne">Returns </span>
            <span className="header-optionLineTwo">&Orders</span>
          </div>
        </Link>
        <Link to="#">
          <div className="header-option">
            <span className="header-optionLineOne">Your </span>
            <span className="header-optionLineTwo">Prime</span>
          </div>
        </Link>
        <Link to="/checkout">
          <div className="header-optionBasket">
            <img src={shoppingCart} alt="shoppingcart" />
            <span className="header-optionLineOne header-optionLineTwo">
              {basket?.length}
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Header;
