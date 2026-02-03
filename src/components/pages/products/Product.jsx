import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

function Product() {
  return (
    <div className="products__item">
      <h4 className="products__item__category">Electronics</h4>
      <h3 className="products__item__title">Wireless Headphones</h3>
      <p className="products__item__description">
        Premium sound quality with active noise cancellation.
      </p>
      <div className="products__item__footer">
        <span className="products__item__price">$79.99</span>
        <span className="products__item__raiting">
          {/* <FontAwesomeIcon icon={faStar} className="star-icon" /> */}⭐ 4.5
        </span>
      </div>
      <button className="products__item__button">Add to Cart</button>
    </div>
  );
}

export default Product;
