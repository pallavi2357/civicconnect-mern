import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Field from '../components/Field.jsx';
import { toast } from '../components/Toaster.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Min 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      await login(form.email, form.password);
      toast('Welcome back!', 'success');
      navigate(location.state?.from?.pathname || '/my-issues', { replace: true });
    } catch (err) {
      toast(err.message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <form className="card auth__card" onSubmit={submit} noValidate>
        <h1>Welcome back</h1>
        <p className="auth__sub">Log in to report and track your issues.</p>

        <Field label="Email" error={errors.email}>
          <input name="email" type="email" value={form.email} onChange={onChange} autoComplete="email" />
        </Field>
        <Field label="Password" error={errors.password}>
          <input name="password" type="password" value={form.password} onChange={onChange} autoComplete="current-password" />
        </Field>

        <button className="btn btn--primary" disabled={busy} type="submit">
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
        <p className="auth__alt">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
