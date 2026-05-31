import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>🛒 ShopApp</Link>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        {user && <Link to="/orders" style={styles.link}>My Orders</Link>}
        {user?.role === 'admin' && <Link to="/admin" style={styles.link}>Admin</Link>}
        <Link to="/cart" style={styles.link}>Cart ({cartCount})</Link>
        {user ? (
          <button onClick={handleLogout} style={styles.btn}>Logout</button>
        ) : (
          <Link to="/login" style={styles.btn}>Login</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: { display:'flex', justifyContent:'space-between', alignItems:'center',
         padding:'12px 24px', background:'#1a1a2e', color:'#fff' },
  brand: { color:'#fff', textDecoration:'none', fontSize:'20px', fontWeight:'bold' },
  links: { display:'flex', gap:'16px', alignItems:'center' },
  link: { color:'#ccc', textDecoration:'none' },
  btn: { background:'#e94560', color:'#fff', border:'none', padding:'8px 16px',
         borderRadius:'6px', cursor:'pointer', textDecoration:'none' }
};