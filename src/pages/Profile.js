import React, { useState, useEffect } from 'react';
import api from '../api';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ full_name: '', phone: '', email: '' });
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      // Используем profile/ без ID, бэкенд сам определит пользователя по токену
      const res = await api.get('profile/');
      setProfile(res.data);
      setForm({
        full_name: res.data.full_name || '',
        phone: res.data.phone || '',
        email: res.data.email || '',
      });
    } catch (err) {
      console.error('Profile fetch error:', err);
      setError('Не удалось загрузить профиль');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setError('');
    setSuccess('');
    try {
      await api.patch('profile/', form);
      setSuccess('Профиль обновлён');
      setEditMode(false);
      fetchProfile();
    } catch (err) {
      console.error('Profile update error:', err);
      setError('Ошибка обновления профиля');
    }
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border" style={{ color: '#86a8cf' }} role="status">
          <span className="visually-hidden">Загрузка...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm animate__animated animate__fadeIn">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="mb-0" style={{ color: '#4a5568' }}>
                  Личный кабинет
                </h2>
                <button
                  className="btn btn-sm"
                  style={{ 
                    backgroundColor: editMode ? '#6c757d' : '#86a8cf', 
                    color: '#fff',
                    borderRadius: '20px'
                  }}
                  onClick={() => setEditMode(!editMode)}
                >
                  {editMode ? 'Отмена' : 'Редактировать'}
                </button>
              </div>

              {error && <div className="alert alert-danger">{error}</div>}
              {success && <div className="alert alert-success">{success}</div>}

              <div className="row g-4">
                <div className="col-md-6">
                  <div className="profile-field">
                    <label className="text-muted small">Логин</label>
                    <p className="fs-5 fw-medium">{profile?.username || '—'}</p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="profile-field">
                    <label className="text-muted small">Email</label>
                    {editMode ? (
                      <input
                        type="email"
                        className="form-control"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    ) : (
                      <p className="fs-5 fw-medium">{profile?.email || '—'}</p>
                    )}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="profile-field">
                    <label className="text-muted small">ФИО</label>
                    {editMode ? (
                      <input
                        type="text"
                        className="form-control"
                        value={form.full_name}
                        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                      />
                    ) : (
                      <p className="fs-5 fw-medium">{profile?.full_name || '—'}</p>
                    )}
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="profile-field">
                    <label className="text-muted small">Телефон</label>
                    {editMode ? (
                      <input
                        type="text"
                        className="form-control"
                        placeholder="8(999)123-45-67"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    ) : (
                      <p className="fs-5 fw-medium">{profile?.phone || '—'}</p>
                    )}
                  </div>
                </div>
              </div>

              {editMode && (
                <button
                  className="btn mt-4 px-4"
                  style={{ backgroundColor: '#86a8cf', color: '#fff' }}
                  onClick={handleSave}
                >
                  Сохранить изменения
                </button>
              )}

              <hr className="my-4" />
              
              <div className="text-muted small">
                <p className="mb-1">Дата регистрации: {profile?.date_joined ? new Date(profile.date_joined).toLocaleDateString('ru-RU') : '—'}</p>
                <p className="mb-0">Всего заявок: {profile?.bookings_count || 0}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;