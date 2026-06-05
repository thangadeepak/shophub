import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Heart, ShoppingCart } from 'lucide-react';

export default function ProductCard({ product, onSelect }) {
  const { wishlist, toggleWishlist, addToCart } = useContext(AppContext);

  const isInWishlist = wishlist.some((item) => item._id === product._id);
  const isOutOfStock = product.countInStock <= 0;

  return (
    <div className="glass-card product-card">
      <div className="product-img-wrapper" onClick={() => onSelect(product._id)}>
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
        />
        <button
          className={`product-wishlist-btn ${isInWishlist ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart size={18} fill={isInWishlist ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3
          className="product-name"
          onClick={() => onSelect(product._id)}
          style={{ cursor: 'pointer' }}
          title={product.name}
        >
          {product.name}
        </h3>
        <p className="product-price">${product.price.toFixed(2)}</p>

        <div className="product-card-footer">
          <button
            className={`btn btn-primary btn-sm`}
            style={{ flexGrow: 1 }}
            disabled={isOutOfStock}
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={16} />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
