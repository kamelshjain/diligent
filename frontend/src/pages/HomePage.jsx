import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/products`);
        if (mounted) setProducts(res.data);
      } catch (e) {
        setError('Failed to load products');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="container"><p>Loading products...</p></div>;
  if (error) return <div className="container"><p className="error">{error}</p></div>;

  return (
    <div className="container">
      <h1 className="page-title">Products</h1>
      <div className="grid products">
        {products.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
            {p.imageUrl && (
              <img className="product-image" src={p.imageUrl} alt={p.name} />
            )}
            <div className="card-body">
              <h3 className="card-title">{p.name}</h3>
              <p className="price">${p.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
