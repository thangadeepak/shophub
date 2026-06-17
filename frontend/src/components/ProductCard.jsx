import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Heart, ShoppingCart, CreditCard } from 'lucide-react';

export default function ProductCard({ product, onSelect }) {
  const { wishlist, toggleWishlist, addToCart, setCurrentTab } = useContext(AppContext);

  const isInWishlist = wishlist.some((item) => item._id === product._id);
  const isOutOfStock = product.countInStock <= 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
    setCurrentTab('cart');
  };

  const handleBuyNow = (e) => {
    e.stopPropagation();
    addToCart(product);
    setCurrentTab('checkout');
  };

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

        <div className="product-card-footer" style={{ display: 'flex', gap: '0.4rem', width: '100%' }}>
          <button
            className="btn btn-secondary btn-sm"
            style={{ flex: 1, padding: '0.4rem 0.5rem', fontSize: '0.8rem' }}
            disabled={isOutOfStock}
            onClick={handleAddToCart}
          >
            <ShoppingCart size={14} />
            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          </button>
          
          {!isOutOfStock && (
            <button
              className="btn btn-primary btn-sm"
              style={{ flex: 1, padding: '0.4rem 0.5rem', fontSize: '0.8rem' }}
              onClick={handleBuyNow}
            >
              <CreditCard size={14} />
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
