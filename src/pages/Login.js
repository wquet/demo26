import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import api from '../api';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('auth/login/', credentials);
      login(res.data.access);
      navigate('/bookings');
    } catch (err) {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="card shadow-sm p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <h2 className="text-center mb-3">Вход</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Логин</label>
            <input type="text" className="form-control" value={credentials.username} onChange={e => setCredentials({ ...credentials, username: e.target.value })} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Пароль</label>
            <input type="password" className="form-control" value={credentials.password} onChange={e => setCredentials({ ...credentials, password: e.target.value })} required />
          </div>
          <button type="submit" className="btn w-100 mt-3" style={{ backgroundColor: '#28A745', color: '#FFFFFF' }}>Войти</button>
        </form>
        <div className="text-center mt-3">
          <Link to="/register">Ещё не зарегистрированы? Регистрация</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;