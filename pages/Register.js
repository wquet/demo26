import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '', password: '', password2: '', email: '', full_name: '', phone: ''
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setSuccess('');
    try {
      await api.post('auth/register/', form);
      setSuccess('Регистрация успешна! Перенаправление на вход...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      if (err.response && err.response.data) {
        setErrors(err.response.data);
      } else {
        setErrors({ detail: 'Ошибка сети' });
      }
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="card shadow-sm p-4" style={{ maxWidth: '500px', width: '100%', backgroundColor: '#ffffffd9' }}>
        <h2 className="text-center mb-3" style={{ color: '#5a6d7c' }}>Регистрация</h2>
        {success && <div className="alert alert-success animate__animated animate__fadeIn">{success}</div>}
        {errors.detail && <div className="alert alert-danger">{errors.detail}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label className="form-label">Логин</label>
            <input type="text" name="username" className={`form-control ${errors.username ? 'is-invalid' : ''}`} value={form.username} onChange={handleChange} required />
            {errors.username && <div className="invalid-feedback">{errors.username}</div>}
            <small className="text-muted">Латиница и цифры, не менее 6 символов</small>
          </div>
          <div className="mb-2">
            <label className="form-label">Пароль</label>
            <input type="password" name="password" className={`form-control ${errors.password ? 'is-invalid' : ''}`} value={form.password} onChange={handleChange} required />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>
          <div className="mb-2">
            <label className="form-label">Подтверждение пароля</label>
            <input type="password" name="password2" className={`form-control ${errors.password2 ? 'is-invalid' : ''}`} value={form.password2} onChange={handleChange} required />
            {errors.password2 && <div className="invalid-feedback">{errors.password2}</div>}
          </div>
          <div className="mb-2">
            <label className="form-label">Email</label>
            <input type="email" name="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} value={form.email} onChange={handleChange} required />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>
          <div className="mb-2">
            <label className="form-label">ФИО</label>
            <input type="text" name="full_name" className={`form-control ${errors.full_name ? 'is-invalid' : ''}`} value={form.full_name} onChange={handleChange} required />
            {errors.full_name && <div className="invalid-feedback">{errors.full_name}</div>}
          </div>
          <div className="mb-2">
            <label className="form-label">Телефон</label>
            <input type="text" name="phone" placeholder="8(999)123-45-67" className={`form-control ${errors.phone ? 'is-invalid' : ''}`} value={form.phone} onChange={handleChange} required />
            {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
          </div>
          <button type="submit" className="btn w-100 mt-3" style={{ backgroundColor: '#86a8cf', color: '#fff' }}>Создать пользователя</button>
        </form>
        <div className="text-center mt-3">
          <Link to="/login" className="text-decoration-none">Уже зарегистрированы? Войти</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;