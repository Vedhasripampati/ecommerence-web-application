import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cartItems, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0)
    return <p style={{ textAlign:'center', marginTop:'40px' }}>Your cart is empty.</p>;

  return (
    <div style={styles.container}>
      <h2>Your Cart</h2>
      {cartItems.map((item) => (
        <div key={item._id} style={styles.item}>
          <img src={item.image || 'https://via.placeholder.com/60'} alt={item.name} style={styles.img} />
          <div style={{ flex:1 }}>
            <p style={styles.name}>{item.name}</p>
            <p style={styles.sub}>Qty: {item.quantity} × ₹{item.price}</p>
          </div>
          <div style={{ textAlign:'right' }}>
            <p style={styles.total}>₹{item.price * item.quantity}</p>
            <button onClick={() => removeFromCart(item._id)} style={styles.removeBtn}>Remove</button>
          </div>
        </div>
      ))}
      <div style={styles.footer}>
        <h3>Total: ₹{cartTotal}</h3>
        <button style={styles.checkoutBtn} onClick={() => navigate('/checkout')}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth:'700px', margin:'0 auto', padding:'24px' },
  item: { display:'flex', gap:'16px', alignItems:'center', padding:'16px',
          border:'1px solid #eee', borderRadius:'8px', marginBottom:'12px', background:'#fff' },
  img: { width:'60px', height:'60px', objectFit:'cover', borderRadius:'6px' },
  name: { fontWeight:'bold', margin:0 },
  sub: { color:'#888', fontSize:'13px', margin:'4px 0 0' },
  total: { fontWeight:'bold', color:'#e94560' },
  removeBtn: { background:'none', border:'1px solid #e94560', color:'#e94560',
               padding:'4px 10px', borderRadius:'4px', cursor:'pointer', fontSize:'12px' },
  footer: { display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'20px' },
  checkoutBtn: { background:'#e94560', color:'#fff', border:'none', padding:'12px 24px',
                 borderRadius:'8px', cursor:'pointer', fontWeight:'bold', fontSize:'16px' }
};