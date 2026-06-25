import { useEffect, useState } from 'react';
import api from '../api/api';

const Cart = () => {
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem('farmconnectCart');
    return stored ? JSON.parse(stored) : [];
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    localStorage.setItem('farmconnectCart', JSON.stringify(cart));
  }, [cart]);

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.product !== id));
  };

  const placeOrder = async () => {
    if (!cart.length) return;
    const orderItems = cart.map((item) => ({
      product: item.product,
      quantity: item.quantity,
      price: item.price,
    }));

    try {
      await api.post('/orders', { items: orderItems });
      setCart([]);
      setMessage('Order placed successfully.');
    } catch (err) {
      setMessage('Could not complete your order.');
    }
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div>
      <h1 className="page-title">Shopping Cart</h1>
      {message && <div className="alert">{message}</div>}
      {cart.length === 0 ? (
        <p>Your cart is empty. Browse products to add items.</p>
      ) : (
        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.product}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button type="button" className="secondary" onClick={() => removeItem(item.product)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="header-row" style={{ marginTop: '20px' }}>
            <strong>Total: ${total.toFixed(2)}</strong>
            <button onClick={placeOrder}>Place Order</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
