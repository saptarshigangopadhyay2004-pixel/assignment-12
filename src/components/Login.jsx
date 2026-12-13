import { useState } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, selectIsAuthenticated } from '../features/auth/authSlice';
import { ErrorBox } from './Status';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/';
  const authed = useSelector(selectIsAuthenticated);
  const { status, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ username: '', password: '' });

  if (authed) return <Navigate to={from} replace />;

  const submit = async (e) => {
    e.preventDefault();
    const res = await dispatch(login(form));
    if (login.fulfilled.match(res)) navigate(from, { replace: true });
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Login</h2>
      <input placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
      <input type="password" placeholder="Password (4+ chars)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      {status === 'failed' && <ErrorBox message={error} />}
      <button disabled={status === 'loading'}>{status === 'loading' ? 'Signing in…' : 'Login'}</button>
    </form>
  );
}
