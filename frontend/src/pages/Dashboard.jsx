import { useEffect, useState } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState('');
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: 0,
    quantity: 0,
    category: '',
    image: null,
  });

  useEffect(() => {
    const fetchDashboard = async () => {
      if (user?.role === 'admin') {
        const response = await api.get('/users');
        setUsers(response.data);
      }
      const response = await api.get('/products');
      setProducts(response.data.filter((product) => user?.role !== 'farmer' || product.farmer._id === user._id));
    };

    fetchDashboard().catch(console.error);
  }, [user]);

  const saveProduct = async (event) => {
    event.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', productForm.name);
      formData.append('description', productForm.description);
      formData.append('price', productForm.price);
      formData.append('quantity', productForm.quantity);
      formData.append('category', productForm.category);
      if (productForm.image) {
        formData.append('image', productForm.image);
      }

      await api.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Product created successfully.');
      setProductForm({ name: '', description: '', price: 0, quantity: 0, category: '', image: null });
    } catch (err) {
      setMessage('Failed to create product.');
    }
  };

  return (
    <div>
      <div className="header-row">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p>Welcome back, {user?.name}. Manage your listings and orders.</p>
        </div>
      </div>

      {user?.role === 'admin' && (
        <section className="card">
          <h2>Admin Users</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {user?.role === 'farmer' && (
        <section className="card">
          <h2>Add Crop or Product</h2>
          {message && <div className="alert">{message}</div>}
          <form onSubmit={saveProduct}>
            <div className="form-control">
              <label>Name</label>
              <input value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} required />
            </div>
            <div className="form-control">
              <label>Description</label>
              <textarea
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                required
              />
            </div>
            <div className="form-control">
              <label>Price</label>
              <input
                type="number"
                value={productForm.price}
                onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                required
              />
            </div>
            <div className="form-control">
              <label>Quantity</label>
              <input
                type="number"
                value={productForm.quantity}
                onChange={(e) => setProductForm({ ...productForm, quantity: Number(e.target.value) })}
                required
              />
            </div>
            <div className="form-control">
              <label>Category</label>
              <input value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} required />
            </div>
            <div className="form-control">
              <label>Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProductForm({ ...productForm, image: e.target.files[0] })}
              />
            </div>
            <button type="submit">Save Product</button>
          </form>
        </section>
      )}

      <section className="card">
        <h2>My Products</h2>
        <div className="grid grid-3">
          {products.map((product) => (
            <div key={product._id} className="card">
              <h3>{product.name}</h3>
              <p>{product.category}</p>
              <p>${product.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
