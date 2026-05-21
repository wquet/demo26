import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile';

const Navbar = () => {
  const { user, logout } = useAuth();
  
  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">
          ConferenceBooking
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">Главная</Link>
            </li>
            {user ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/bookings">Мои заявки</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/profile">Профиль</Link>
                </li>
                <li className="nav-item ms-2">
                  <button 
                    className="btn btn-outline-secondary btn-sm px-3" 
                    onClick={logout}
                    style={{ borderRadius: '8px' }}
                  >
                    Выйти
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Войти</Link>
                </li>
                <li className="nav-item ms-2">
                  <Link 
                    className="btn btn-sm px-3" 
                    to="/register"
                    style={{ backgroundColor: '#28A745', color: '#FFFFFF', borderRadius: '8px' }}
                  >
                    Регистрация
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <main className="flex-grow-1" style={{ backgroundColor: '#FFFFFF' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
              <Route path="/bookings" element={
                <ProtectedRoute><Bookings /></ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute><Profile /></ProtectedRoute>
              } />
            </Routes>
          </main>
          <footer className="py-3 text-center">
            <small>2026 ConferenceBooking. Все права защищены.</small>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;