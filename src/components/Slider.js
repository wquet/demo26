import React, { useState, useEffect, useCallback } from 'react';
import auditorium from '../images/auditorium.jpeg';
import coworking from '../images/coworking.jpeg';
import cinema from '../images/cinema.jpeg';
import zal from '../images/zal.jpeg';
const slides = [
  {
    src: auditorium,
    alt: 'Аудитория',
    caption: 'Просторная аудитория для лекций и семинаров',
  },
  {
    src: coworking,
    alt: 'Коворкинг',
    caption: 'Современный коворкинг с комфортной атмосферой',
  },
  {
    src: cinema,
    alt: 'Кинозал',
    caption: 'Кинозал для презентаций и кинопоказов',
  },
  {
    src: zal,
    alt: 'Болшой зал',
    caption: 'Зал для презентаций и показов',
  },
];

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = useCallback(() => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setTimeout(() => setIsTransitioning(false), 600);
    }
  }, [isTransitioning]);

  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsTransitioning(false), 600);
    }
  };

  const goToSlide = (index) => {
    if (!isTransitioning && index !== currentSlide) {
      setIsTransitioning(true);
      setCurrentSlide(index);
      setTimeout(() => setIsTransitioning(false), 600);
    }
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="custom-carousel">
      <div className="carousel-container">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <img 
              src={slide.src} 
              alt={slide.alt}
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            <div className="carousel-caption">
              <h5>{slide.alt}</h5>
              <p>{slide.caption}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
            aria-label={`Перейти к слайду ${index + 1}`}
          />
        ))}
      </div>

      <button className="carousel-btn prev" onClick={prevSlide} aria-label="Предыдущий слайд">
        ‹
      </button>
      <button className="carousel-btn next" onClick={nextSlide} aria-label="Следующий слайд">
        ›
      </button>
    </div>
  );
};

export default Slider;