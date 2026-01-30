import Button from "./Button";
import { useState } from "react";

function ProductCard({ product, onAdd }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`product-card ${isHovered ? "product-card--hover" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="product-card__image">
        <img src={product.image} alt={product.name} />
        {isHovered && <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.06)" }}></div>}
      </div>
      <div className="product-card__content">
        <h4 className="product-card__title">{product.name}</h4>
        {product.description && (
          <p className="product-card__desc">{product.description}</p>
        )}
        <div className="product-card__footer">
          <p className="product-card__price">₹ {product.price.toLocaleString()}</p>
          <Button label="Add" onClick={() => onAdd(product)} variant="small" />
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
