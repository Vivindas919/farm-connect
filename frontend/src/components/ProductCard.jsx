import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <article className="card product-card">
      <img src={product.image || 'https://via.placeholder.com/400x250?text=No+Image'} alt={product.name} />
      <div>
        <h3>{product.name}</h3>
        <p>{product.category}</p>
        <p>${product.price.toFixed(2)}</p>
        <Link to={`/product/${product._id}`}>
          <button>View</button>
        </Link>
      </div>
    </article>
  );
};

export default ProductCard;
