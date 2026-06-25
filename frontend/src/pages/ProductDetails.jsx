import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      const response = await api.get(`/products/${id}`);
      setProduct(response.data);
    };
    fetchProduct().catch(console.error);
  }, [id]);

  const addToCart = () => {
    const currentCart = JSON.parse(localStorage.getItem('farmconnectCart') || '[]');
    const existing = currentCart.find((item) => item.product === product._id);
    if (existing) {
      existing.quantity += qty;
    } else {
      currentCart.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: qty,
      });
    }
    localStorage.setItem('farmconnectCart', JSON.stringify(currentCart));
    setMessage('Added to cart.');
  };

  if (!product) {
    return <p>Loading product...</p>;
  }

  return (
    <div className="card">
      <h1>{product.name}</h1>
      <img
        src={product.image || 'https://via.placeholder.com/800x400?text=No+Image'}
        alt={product.name}
        style={{ width: '100%', borderRadius: '16px', marginBottom: '16px' }}
      />
      <p>{product.description}</p>
      <p>Category: {product.category}</p>
      <p>Price: ${product.price.toFixed(2)}</p>
      <p>Quantity available: {product.quantity}</p>
      <div className="form-control">
        <label>Quantity</label>
        <input type="number" min="1" value={qty} onChange={(e) => setQty(Number(e.target.value))} />
      </div>
      <button onClick={addToCart}>Add to Cart</button>
      {message && <div className="alert">{message}</div>}
    </div>
  );
};

export default ProductDetails;
