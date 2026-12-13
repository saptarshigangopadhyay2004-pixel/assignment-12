import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartTotals } from '../features/cart/cartSlice';
import { selectUser, logout } from '../features/auth/authSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { count } = useSelector(selectCartTotals);
  const user = useSelector(selectUser);

  return (
    <header className="nav">
      <Link to="/" className="brand">🛍️ Redux Shop</Link>
      <nav>
        <NavLink to="/">Products</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
        {user && <NavLink to="/orders">Orders</NavLink>}
        {user ? (
          <>
            <span className="muted">Hi, {user.username}</span>
            <button onClick={() => { dispatch(logout()); navigate('/'); }}>Logout</button>
          </>
        ) : <NavLink to="/login">Login</NavLink>}
      </nav>
    </header>
  );
}
