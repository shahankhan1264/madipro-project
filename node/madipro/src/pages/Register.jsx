import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { authService } from '../services';
import './Auth.css';

export default function Register() {
  const [form, setForm]       = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login }  = useAuthStore();
  const navigate   = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.phone || !form.password) return setError('All fields are required');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    setLoading(true);
    try {
      const data = await authService.register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
      login(data.user, data.token);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <span className="brand-mark">+</span>
          <span className="brand-name">madi<span>pro</span></span>
        </div>
        <h2>Create Account</h2>
        <p className="auth-subtitle">Join madipro for fast medicine delivery</p>

        {error && <div className="auth-error" role="alert">{error}</div>}

        <form onSubmit={handleSubmit} noValidate>
          {[
            { key: 'name',    label: 'Full Name',        type: 'text',     placeholder: 'Your full name',          auto: 'name' },
            { key: 'email',   label: 'Email Address',    type: 'email',    placeholder: 'you@example.com',         auto: 'email' },
            { key: 'phone',   label: 'Phone Number',     type: 'tel',      placeholder: '10-digit mobile number',  auto: 'tel' },
            { key: 'password',label: 'Password',         type: 'password', placeholder: 'Min 6 characters',        auto: 'new-password' },
            { key: 'confirm', label: 'Confirm Password', type: 'password', placeholder: 'Re-enter password',       auto: 'new-password' },
          ].map((f) => (
            <div className="form-group" key={f.key}>
              <label htmlFor={`reg-${f.key}`}>{f.label}</label>
              <input id={`reg-${f.key}`} type={f.type} placeholder={f.placeholder} autoComplete={f.auto}
                value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          ))}
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth-switch">Already have an account? <Link to="/login">Sign In</Link></p>
      </div>
    </div>
  );
}
