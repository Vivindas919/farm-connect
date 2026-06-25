import { useEffect, useState } from 'react';
import api from '../api/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      const response = await api.get('/orders/mine');
      setOrders(response.data);
      setLoading(false);
    };
    fetchOrders().catch(console.error);
  }, []);

  return (
    <div>
      <h1 className="page-title">Order History</h1>
      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders found yet.</p>
      ) : (
        <div className="grid">
          {orders.map((order) => (
            <div key={order._id} className="card">
              <h3>Order {order._id.slice(-6)}</h3>
              <p>Total: ${order.totalPrice.toFixed(2)}</p>
              <p>Status: {order.status}</p>
              <p>Items: {order.products.length}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
