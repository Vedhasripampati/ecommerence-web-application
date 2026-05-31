import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [address, setAddress] = useState({ street: '', city: '', pincode: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleOrder = async () => {
    try {
      const items = cartItems.map((item) => ({
        product: item._id,
        quantity: item.quantity,
        price: item.price
      }));
      await api.post('/orders', { items, total: cartTotal, shippingAddress: address });
      clearCart();
      setMessage('Order placed successfully!');
      setTimeout(() => navigate('/orders'), 2000);
    } catch (err) {
      setMessage('Failed to place order. Please login first.');
    }
  };

  return (
    <div style={styles.container}>
      <h2>Checkout</h2>
      <div style={styles.box}>
        <h3>Order Summary</h3>
        {cartItems.map((item) => (
          <p key={item._id}>{item.name} × {item.quantity} = ₹{item.price * item.quantity}</p>
        ))}
        <h3>Total: ₹{cartTotal}</h3>
        <hr />
        <h3>Shipping Address</h3>
        <input style={styles.input} placeholder="Street"
          onChange={(e) => setAddress({ ...address, street: e.target.value })} />
        <input style={styles.input} placeholder="City"
          onChange={(e) => setAddress({ ...address, city: e.target.value })} />
        <input style={styles.input} placeholder="Pincode"
          onChange={(e) => setAddress({ ...address, pincode: e.target.value })} />
        <button style={styles.btn} onClick={handleOrder}>Place Order</button>
        {message && <p style={{ color:'green', fontWeight:'bold' }}>{message}</p>}
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth:'500px', margin:'0 auto', padding:'24px' },
  box: { background:'#fff', padding:'24px', borderRadius:'10px',
         boxShadow:'0 2px 10px rgba(0,0,0,0.08)', display:'flex', flexDirection:'column', gap:'10px' },
  input: { padding:'10px', border:'1px solid #ddd', borderRadius:'6px', fontSize:'14px' },
  btn: { background:'#e94560', color:'#fff', border:'none', padding:'12px',
         borderRadius:'6px', cursor:'pointer', fontWeight:'bold' }
};