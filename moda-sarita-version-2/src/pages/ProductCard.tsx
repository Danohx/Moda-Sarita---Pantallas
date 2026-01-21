import React from 'react';
import { Link } from 'react-router-dom';

interface ProductCardV2Props {
  id: string;
  title: string;
  description: string;
  price: number;
  imageUrl?: string;
}

export const ProductCardV2: React.FC<ProductCardV2Props> = ({
  id,
  title,
  description,
  price,
  imageUrl
}) => {
  const imageSrc = imageUrl || `https://loremflickr.com/400/600/clothing,fashion?random=${id}`;

  return (
    <div className="product-card-v2">
      <div className="product-card-v2-image">
        <img src={imageSrc} alt={title} />
        <div className="product-card-v2-overlay">
          <button className="product-card-v2-wishlist">
            <span className="material-symbols-outlined">favorite</span>
          </button>
          <button className="product-card-v2-quickview">
            <span className="material-symbols-outlined">visibility</span>
          </button>
        </div>
        <div className="product-card-v2-badge">NUEVO</div>
      </div>
      <div className="product-card-v2-content">
        <div className="product-card-v2-header">
          <h3 className="product-card-v2-title">{title}</h3>
          <p className="product-card-v2-description">{description}</p>
        </div>
        <div className="product-card-v2-footer">
          <span className="product-card-v2-price">${price.toFixed(2)}</span>
          <div className="product-card-v2-actions">
            <Link to={`/product/${id}`} className="product-card-v2-detail">
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
            <button className="product-card-v2-cart">
              <span className="material-symbols-outlined">add_shopping_cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};