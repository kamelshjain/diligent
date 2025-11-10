import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../contexts/CartContext.jsx';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/products/${id}`);
        if (mounted) setProduct(res.data);
      } catch (e) {
        setError('Failed to load product');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  if (loading) return <p className="container">Loading...</p>;
  if (error) return <p className="container">{error}</p>;
  if (!product) return <p className="container">Not found</p>;

  return (
    <div className="container">
      {product.imageUrl && (
        <img className="product-image" style={{ maxWidth: 480 }} src={product.imageUrl} alt={product.name} />
      )}
      <h1 className="page-title">{product.name}</h1>
      <p className="muted">{product.description}</p>
      <p className="price">${product.price}</p>
      <button className="btn btn-primary" onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}
