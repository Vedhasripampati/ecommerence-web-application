import { useEffect, useState } from 'react';
import api from '../api';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name:'', price:'', description:'', stock:'', category:'', image:'' });
  const [tab, setTab] = useState('products');

  useEffect(() => {
    api.get('/products').then(({ data }) => setProducts(data));
    api.get('/orders/all').then(({ data }) => setOrders(data));
  }, []);

  const addProduct = async () => {
    const { data } = await api.post('/products', { ...form, price: Number(form.price), stock: Number(form.stock) });
    setProducts([...products, data]);
    setForm({ name:'', price:'', description:'', stock:'', category:'', image:'' });
  };

  const deleteProduct = async (id) => {
    await api.delete(`/products/${id}`);
    setProducts(products.filter((p) => p._id !== id));
  };

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    setOrders(orders.map((o) => o._id === id ? { ...o, status } : o));
  };

  return (
    <div style={styles.container}>
      <h2>Admin Dashboard</h2>
      <div style={styles.tabs}>
        <button style={tab==='products' ? styles.activeTab : styles.tab} onClick={() => setTab('products')}>Products</button>
        <button style={tab==='orders' ? styles.activeTab : styles.tab} onClick={() => setTab('orders')}>Orders</button>
      </div>

      {tab === 'products' && (
        <div>
          <div style={styles.formBox}>
            <h3>Add New Product</h3>
            {['name','price','description','stock','category','image'].map((field) => (
              <input key={field} style={styles.input} placeholder={field.charAt(0).toUpperCase()+field.slice(1)}
                value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })} />
            ))}
            <button style={styles.btn} onClick={addProduct}>Add Product</button>
          </div>
          <h3>All Products</h3>
          {products.map((p) => (
            <div key={p._id} style={styles.row}>
              <span>{p.name} — ₹{p.price} — Stock: {p.stock}</span>
              <button onClick={() => deleteProduct(p._id)} style={styles.delBtn}>Delete</button>
            </div>
          ))}
        </div>
      )}

      {tab === 'orders' && (
        <div>
          <h3>All Orders</h3>
          {orders.map((o) => (
            <div key={o._id} style={styles.row}>
              <div>
                <p style={{ margin:0, fontWeight:'bold' }}>#{o._id.slice(-6).toUpperCase()} — {o.user?.name} — ₹{o.total}</p>
                <p style={{ margin:0, fontSize:'13px', color:'#888' }}>{o.user?.email}</p>
              </div>
              <select value={o.status} onChange={(e) => updateStatus(o._id, e.target.value)} style={styles.select}>
                {['pending','processing','shipped','delivered'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { maxWidth:'900px', margin:'0 auto', padding:'24px' },
  tabs: { display:'flex', gap:'10px', marginBottom:'20px' },
  tab: { padding:'10px 20px', border:'1px solid #ddd', borderRadius:'6px', cursor:'pointer', background:'#fff' },
  activeTab: { padding:'10px 20px', border:'none', borderRadius:'6px', cursor:'pointer', background:'#1a1a2e', color:'#fff' },
  formBox: { background:'#fff', padding:'20px', borderRadius:'10px', marginBottom:'24px',
             boxShadow:'0 2px 8px rgba(0,0,0,0.07)', display:'flex', flexDirection:'column', gap:'10px' },
  input: { padding:'10px', border:'1px solid #ddd', borderRadius:'6px', fontSize:'14px' },
  btn: { background:'#1a1a2e', color:'#fff', border:'none', padding:'10px', borderRadius:'6px', cursor:'pointer' },
  row: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px',
         border:'1px solid #eee', borderRadius:'8px', marginBottom:'10px', background:'#fff' },
  delBtn: { background:'#e94560', color:'#fff', border:'none', padding:'6px 12px', borderRadius:'4px', cursor:'pointer' },
  select: { padding:'8px', border:'1px solid #ddd', borderRadius:'6px', fontSize:'13px' }
};