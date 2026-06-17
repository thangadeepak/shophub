import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { ShoppingCart, Heart, ArrowLeft, CreditCard } from 'lucide-react';

export default function ProductDetail({ productId, onBack }) {
  const { fetchProductById, addToCart, wishlist, toggleWishlist, setCurrentTab } = useContext(AppContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      const data = await fetchProductById(productId);
      if (data) {
        setProduct(data);
      }
      setLoading(false);
    };
    loadProduct();
  }, [productId]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-secondary)' }}>
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem' }}>
        <p>Product not found.</p>
        <button className="btn btn-secondary" onClick={onBack} style={{ marginTop: '1rem' }}>
          <ArrowLeft size={16} /> Back to Shop
        </button>
      </div>
    );
  }

  const isOutOfStock = product.countInStock <= 0;
  const isInWishlist = wishlist.some((item) => item._id === product._id);

  return (
    <div>
      <button className="btn btn-secondary btn-sm" onClick={onBack} style={{ marginBottom: '2rem' }}>
        <ArrowLeft size={16} /> Back to Shop
      </button>

      <div className="detail-grid">
        <div className="detail-img-card">
          <img src={product.image} alt={product.name} className="detail-img" />
        </div>

        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>

          <h3 className="detail-desc-title">Description</h3>
          <p className="detail-desc">{product.description}</p>

          <div className="stock-status">
            <span>Availability:</span>
            <span className={`badge ${isOutOfStock ? 'badge-danger' : 'badge-success'}`}>
              {isOutOfStock ? 'Out of Stock' : `${product.countInStock} In Stock`}
            </span>
          </div>

          {!isOutOfStock && (
            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <label className="form-label" style={{ marginBottom: 0 }}>Quantity:</label>
              <select
                className="cart-qty-select"
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                style={{ width: '80px' }}
              >
                {[...Array(product.countInStock).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              className="btn btn-secondary"
              style={{ flexGrow: 1 }}
              disabled={isOutOfStock}
              onClick={() => {
                addToCart(product, qty);
                setCurrentTab('cart');
              }}
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>

            {!isOutOfStock && (
              <button
                className="btn btn-primary"
                style={{ flexGrow: 1 }}
                onClick={() => {
                  addToCart(product, qty);
                  setCurrentTab('checkout');
                }}
              >
                <CreditCard size={18} /> Buy Now
              </button>
            )}

            <button
              className={`btn btn-secondary ${isInWishlist ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
              style={{
                borderColor: isInWishlist ? 'var(--danger)' : '',
                color: isInWishlist ? 'var(--danger)' : '',
                padding: '0.75rem 1rem',
              }}
              title={isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <Heart size={18} fill={isInWishlist ? 'var(--danger)' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
