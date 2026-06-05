import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';

export default function Wishlist({ onSelectProduct, onGoToShop }) {
  const { wishlist, toggleWishlist, addToCart } = useContext(AppContext);

  if (wishlist.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem' }}>
        <Heart size={64} style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }} />
        <h2>Your Wishlist is Empty</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', marginBottom: '2rem' }}>
          Keep track of items you love by adding them to your wishlist.
        </p>
        <button className="btn btn-primary" onClick={onGoToShop}>
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>My Wishlist</h1>

      <div className="products-grid">
        {wishlist.map((product) => {
          const isOutOfStock = product.countInStock <= 0;

          return (
            <div key={product._id} className="glass-card product-card">
              <div className="product-img-wrapper" onClick={() => onSelectProduct(product._id)}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                />
                <button
                  className="product-wishlist-btn active"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(product);
                  }}
                  title="Remove from Wishlist"
                >
                  <Heart size={18} fill="currentColor" />
                </button>
              </div>

              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3
                  className="product-name"
                  onClick={() => onSelectProduct(product._id)}
                  style={{ cursor: 'pointer' }}
                >
                  {product.name}
                </h3>
                <p className="product-price">${product.price.toFixed(2)}</p>

                <div className="product-card-footer">
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ flexGrow: 1 }}
                    disabled={isOutOfStock}
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingCart size={16} />
                    {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => toggleWishlist(product)}
                    title="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
