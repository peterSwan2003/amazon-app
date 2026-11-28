import imageHome from "../images/imageHome.jpg";
import productImage1 from "../images/product1.jpg";
import productImage2 from "../images/product2.jpg";
import productImage3 from "../images/product3.jpg";
import productImage4 from "../images/product4.jpg";
import productImage5 from "../images/product5.jpg";
import productImage6 from "../images/product6.jpg";
import shortid from "shortid";
import Product from "./Product";
import "./Home.css";
import { useAuth } from "../context/GlobalState";

const Home = () => {
  const { search } = useAuth();

  const products = [
    {
      id: shortid.generate(),
      image: productImage1,
      price: 64,
      rating: 5,
      title: "this is headpohne origenal year 2025 new prouduct",
    },
    {
      id: shortid.generate(),
      image: productImage2,
      price: 694,
      rating: 4,
      title: "this is laptob lenovo origenal year 2025 new prouduct",
    },
    {
      id: shortid.generate(),
      image: productImage3,
      price: 35,
      rating: 3,
      title: "this is keyboard gaming origenal year 2025 new prouduct",
    },
    {
      id: shortid.generate(),
      image: productImage4,
      price: 20,
      rating: 4,
      title: "this is mouse waireless origenal year 2025 new prouduct",
    },
    {
      id: shortid.generate(),
      image: productImage5,
      price: 75,
      rating: 2,
      title: "this is ring light origenal year 2025 new prouduct",
    },
    {
      id: shortid.generate(),
      image: productImage6,
      price: 900,
      rating: 5,
      title: "this is samsung s25 ultra origenal year 2025 new prouduct",
    },
  ];

  const filteredProduct = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="home">
      <div className="container">
        <img src={imageHome} alt="image-home" className="image-home" />

        <div className="home-row">
          {filteredProduct.slice(0, 2).map((product) => (
            <Product
              key={product.id}
              id={product.id}
              image={product.image}
              price={product.price}
              rating={product.rating}
              title={product.title}
            />
          ))}
        </div>

        <div className="home-row">
          {filteredProduct.slice(2, 5).map((product) => (
            <Product
              key={product.id}
              id={product.id}
              image={product.image}
              price={product.price}
              rating={product.rating}
              title={product.title}
            />
          ))}
        </div>

        <div className="home-row">
          {filteredProduct.slice(5, 6).map((product) => (
            <Product
              key={product.id}
              id={product.id}
              image={product.image}
              price={product.price}
              rating={product.rating}
              title={product.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
