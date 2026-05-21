import React from 'react';
import Slider from '../components/Slider';
import auditorium from '../images/auditorium.jpeg';
import coworking from '../images/coworking.jpeg';
import cinema from '../images/cinema.jpeg';

const rooms = [
  {
    title: 'Аудитория',
    description: 'Просторное помещение для лекций, семинаров и образовательных мероприятий.',
    image: auditorium
  },
  {
    title: 'Коворкинг',
    description: 'Современное рабочее пространство для командной работы и встреч.',
    image: coworking
  },
  {
    title: 'Кинозал',
    description: 'Кинозал для презентаций, показов фильмов и проведения мероприятий.',
    image: cinema
  }
];

const Home = () => {
  return (
    <div className="container mt-3">
      <h1 className="text-center mb-4">
        Бронирование конференц-помещений
      </h1>
      
      <Slider />

      <div className="my-5">
        <h2 className="text-center mb-4">
          Наши помещения
        </h2>
        <p className="text-center mb-5" style={{ maxWidth: '700px', margin: '0 auto', color: '#6c757d' }}>
          Выберите подходящее помещение для вашего мероприятия.
        </p>
        
        <div className="row g-4">
          {rooms.map((room, index) => (
            <div key={index} className="col-lg-4 col-md-6">
              <div className="card h-100 animate__animated animate__fadeInUp" 
                   style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="card-img-top">
                  <img 
                    src={room.image} 
                    alt={room.title}
                  />
                </div>
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title mb-3">
                    {room.title}
                  </h4>
                  <p className="card-text text-muted flex-grow-1" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                    {room.description}
                  </p>
                </div>
                <div className="card-footer bg-transparent border-0 pb-3 px-3">
                  <button 
                    className="btn w-100"
                    style={{ backgroundColor: '#28A745', color: '#FFFFFF' }}
                  >
                    Забронировать
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;