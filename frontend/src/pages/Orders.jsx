import { useEffect, useState } from 'react';
import api from '../api';

const statusColor = {
  pending: '#f39c12', processing: '#3498db',
  shipped: '#9b59b6', delivered: '#2ecc71'
};

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders/mine').then(({ data }) => setOrders(data));
  }, []);

  if (orders.length === 0)
    return <p style={{ textAlign:'center', marginTop:'40px' }}>No orders yet.</p>;

  return (
    <div style={styles.container}>
      <h2>My Orders</h2>
      {orders.map((order) => (
        <div key={order._id} style={styles.card}>
          <div style={styles.header}>
            <span style={styles.id}>Order #{order._id.slice(-6).toUpperCase()}</span>
            <span style={{ ...styles.badge, background: statusColor[order.status] }}>
              {order.status.toUpperCase()}
            </span>
          </div>
          {order.items.map((item, i) => (
            <p key={i} style={styles.item}>
              {item.product?.name || 'Product'} × {item.quantity} — ₹{item.price * item.quantity}
            </p>
          ))}
          <p style={styles.total}>Total: ₹{order.total}</p>
          <p style={styles.date}>{new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: { maxWidth:'700px', margin:'0 auto', padding:'24px' },
  card: { background:'#fff', border:'1px solid #eee', borderRadius:'10px',
          padding:'20px', marginBottom:'16px', boxShadow:'0 2px 6px rgba(0,0,0,0.06)' },
  header: { display:'flex', justifyContent:'space-between', marginBottom:'12px' },
  id: { fontWeight:'bold', fontSize:'15px' },
  badge: { color:'#fff', padding:'4px 12px', borderRadius:'20px', fontSize:'12px', fontWeight:'bold' },
  item: { margin:'4px 0', color:'#555', fontSize:'14px' },
  total: { fontWeight:'bold', marginTop:'10px', color:'#e94560' },
  date: { color:'#aaa', fontSize:'12px', marginTop:'4px' }
};