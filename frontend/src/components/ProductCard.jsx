import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div style={styles.card}>
      <img
        src={product.image || 'https://via.placeholder.com/200'}
        alt={product.name}
        style={styles.img}
      />
      <div style={styles.body}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.category}>{product.category}</p>
        <p style={styles.desc}>{product.description}</p>
        <div style={styles.footer}>
          <span style={styles.price}>₹{product.price}</span>
          <button onClick={() => addToCart(product)} style={styles.btn}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: { border:'1px solid #eee', borderRadius:'10px', overflow:'hidden',
          background:'#fff', boxShadow:'0 2px 8px rgba(0,0,0,0.07)' },
  img: { width:'100%', height:'180px', objectFit:'cover' },
  body: { padding:'12px' },
  name: { margin:'0 0 4px', fontSize:'16px' },
  category: { color:'#888', fontSize:'12px', margin:'0 0 6px' },
  desc: { fontSize:'13px', color:'#555', margin:'0 0 12px' },
  footer: { display:'flex', justifyContent:'space-between', alignItems:'center' },
  price: { fontWeight:'bold', fontSize:'18px', color:'#e94560' },
  btn: { background:'#1a1a2e', color:'#fff', border:'none', padding:'8px 14px',
         borderRadius:'6px', cursor:'pointer' }
};