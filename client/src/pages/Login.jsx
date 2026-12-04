import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { loginUser, getErrorMessage } from '../services/api';
import FormField from '../components/FormField';
import Alert from '../components/Alert';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.password) e.password = 'Enter your password';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setSubmitting(true);
    setServerError('');
    try {
      const { data } = await loginUser(form);
      login(data);
      navigate(location.state?.from || (data.role === 'admin' ? '/admin' : '/'), { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err)); // form values are kept
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-wrap">
      <form onSubmit={handleSubmit} noValidate className="form-card auth-card">
        <h1>Log in</h1>
        <Alert type="error" message={serverError} onClose={() => setServerError('')} />
        <FormField label="Email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} error={errors.email} />
        <FormField label="Password" name="password" type="password" autoComplete="current-password" value={form.password} onChange={handleChange} error={errors.password} />
        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
        <p className="muted">New to TripTales? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  );
}
