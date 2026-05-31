import { useEffect, useState } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products').then(({ data }) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p style={{ textAlign:'center', marginTop:'40px' }}>Loading products...</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>All Products</h2>
      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div style={styles.grid}>
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth:'1100px', margin:'0 auto', padding:'24px' },
  heading: { marginBottom:'20px' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:'20px' }
};