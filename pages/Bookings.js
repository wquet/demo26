import React, { useState, useEffect } from 'react';
import api from '../api';
import BookingForm from '../components/BookingForm';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchBookings = async () => {
    try {
      const res = await api.get('bookings/');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const handleCreated = (newBooking) => {
    setBookings([newBooking, ...bookings]);
    setShowForm(false);
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'APPROVED': return 'bg-success';
      case 'COMPLETED': return 'bg-secondary';
      default: return 'bg-warning text-dark';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'PENDING': return 'Новая';
      case 'APPROVED': return 'Мероприятие назначено';
      case 'COMPLETED': return 'Мероприятие завершено';
      default: return status;
    }
  };

  const getPaymentText = (method) => {
    switch(method) {
      case 'CASH': return 'Наличные';
      case 'ONLINE': return 'Онлайн';
      case 'INVOICE': return 'Счёт';
      default: return method;
    }
  };

  const getRoomText = (type) => {
    switch(type) {
      case 'AUD': return 'Аудитория';
      case 'COW': return 'Коворкинг';
      case 'CIN': return 'Кинозал';
      default: return type;
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3" style={{ color: '#5a6d7c' }}>Мои заявки</h2>
      <button className="btn mb-3" style={{ backgroundColor: '#a3cfcd', color: '#2c3e50' }} onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Скрыть форму' : 'Новая бронь'}
      </button>
      {showForm && <BookingForm onCreated={handleCreated} />}
      <div className="list-group mt-3">
        {bookings.length === 0 && <p className="text-muted">У вас пока нет заявок.</p>}
        {bookings.map(b => (
          <div key={b.id} className="list-group-item d-flex justify-content-between align-items-center animate__animated animate__fadeInUp" style={{ backgroundColor: '#f4f7f6', borderColor: '#dde2e0' }}>
            <div>
              <strong>{getRoomText(b.room_type)}</strong> — {new Date(b.start_time).toLocaleString('ru-RU')}<br />
              <small>Оплата: {getPaymentText(b.payment_method)}</small><br />
              <small className={`badge ${getStatusBadge(b.status)}`}>
                {getStatusText(b.status)}
              </small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookings;