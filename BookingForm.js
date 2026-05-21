import React, { useState } from 'react';
import api from '../api';

const roomTypes = [
  { value: 'AUD', label: 'Аудитория' },
  { value: 'COW', label: 'Коворкинг' },
  { value: 'CIN', label: 'Кинозал' },
];
const paymentMethods = [
  { value: 'CASH', label: 'Наличные' },
  { value: 'ONLINE', label: 'Онлайн' },
  { value: 'INVOICE', label: 'Счёт' },
];

const BookingForm = ({ onCreated }) => {
  const [form, setForm] = useState({ room_type: 'AUD', start_time: '', payment_method: 'CASH' });
  const [error, setError] = useState('');

  const getMinDateTime = () => {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    const local = new Date(now.getTime() - offset * 60000);
    return local.toISOString().slice(0, 16);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!form.start_time) {
      setError('Выберите дату и время');
      return;
    }
    
    // Создаём дату в локальном часовом поясе
    const localDate = new Date(form.start_time);
    const now = new Date();
    
    if (localDate < now) {
      setError('Нельзя выбрать прошедшую дату');
      return;
    }
    
    try {
      const res = await api.post('bookings/', {
        room_type: form.room_type,
        start_time: localDate.toISOString(),
        payment_method: form.payment_method
      });
      onCreated(res.data);
      setForm({ room_type: 'AUD', start_time: '', payment_method: 'CASH' });
    } catch (err) {
      if (err.response && err.response.data) {
        const messages = typeof err.response.data === 'string' 
          ? err.response.data 
          : Object.values(err.response.data).flat().join(' ');
        setError(messages || 'Ошибка сохранения');
      } else {
        setError('Ошибка сохранения');
      }
    }
  };

  return (
    <div className="card p-3 mb-3" style={{ backgroundColor: '#eaf2f1' }}>
      <h5 className="mb-3" style={{ color: '#4a5568' }}>Новая заявка на бронирование</h5>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="row g-2 align-items-end">
          <div className="col-md-3 col-12 mb-2 mb-md-0">
            <label className="form-label">Тип помещения</label>
            <select className="form-select" value={form.room_type} onChange={e => setForm({...form, room_type: e.target.value})}>
              {roomTypes.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
          </div>
          <div className="col-md-4 col-12 mb-2 mb-md-0">
            <label className="form-label">Время начала</label>
            <input 
              type="datetime-local" 
              className="form-control" 
              value={form.start_time} 
              min={getMinDateTime()}
              onChange={e => setForm({...form, start_time: e.target.value})} 
              required 
            />
          </div>
          <div className="col-md-3 col-12 mb-2 mb-md-0">
            <label className="form-label">Оплата</label>
            <select className="form-select" value={form.payment_method} onChange={e => setForm({...form, payment_method: e.target.value})}>
              {paymentMethods.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
            </select>
          </div>
          <div className="col-md-2 col-12">
            <button type="submit" className="btn w-100" style={{ backgroundColor: '#a3cfcd', color: '#2c3e50' }}>Создать</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;