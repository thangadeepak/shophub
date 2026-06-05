import React, { useEffect, useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { Search } from 'lucide-react';

export default function Home({ onSelectProduct }) {
  const { products, fetchProducts, loading } = useContext(AppContext);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('');

  // Static categories for filtering
  const categories = ['All', 'Electronics', 'Fashion', 'Home & Kitchen'];

  useEffect(() => {
    fetchProducts(search, category, sort);
  }, [search, category, sort]);

  return (
    <div>
      <div className="hero-section">
        <h1 className="hero-title">Welcome to ShopHub</h1>
        <p className="hero-subtitle">
          Discover handpicked premium items designed to elevate your everyday lifestyle.
        </p>
      </div>

      <div className="filter-bar">
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search
            size={18}
            style={{
              position: 'absolute',
              left: '0.85rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
            }}
          />
        </div>

        <div>
          <select
            className="form-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                Category: {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            className="form-input"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort by: Latest</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          Loading premium products...
        </div>
      ) : products.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          No products found. Try adjustments to your search or filters.
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}
