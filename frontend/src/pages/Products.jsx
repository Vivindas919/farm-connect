import { useEffect, useState } from 'react';
import api from '../api/api';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const response = await api.get('/products', { params: { search } });
      setProducts(response.data);
      setLoading(false);
    };

    fetchProducts().catch(console.error);
  }, [search]);

  return (
    <div>
      <div className="header-row">
        <div>
          <h1 className="page-title">Farm Products</h1>
          <p>Find fresh produce and farm goods from local farmers.</p>
        </div>
        <input
          type="search"
          placeholder="Search products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="grid grid-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
