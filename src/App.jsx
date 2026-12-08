import { useState, useEffect } from 'react';
import './App.css';

const slides = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
    title: 'Yosemite Valley',
    caption: 'Granite cliffs and pine forests at sunrise'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80',
    title: 'Mountain Ridge',
    caption: 'Golden light over misty alpine peaks'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    title: 'Tropical Coastline',
    caption: 'Turquoise waves meeting white sand'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
    title: 'Starry Night Sky',
    caption: 'Milky Way arching above snow-covered mountains'
  }
];

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Automatically advance slides every 3 seconds when auto-play is active
  useEffect(() => {
    if (!isAutoPlay) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer);
  }, [isAutoPlay]);

  return (
    <div className="app-container">
      <h1>Ex.05: Image Carousel in React</h1>

      <div className="carousel-wrapper">
        <button className="nav-btn prev" onClick={prevSlide} aria-label="Previous Slide">
          &#10094;
        </button>

        <div className="slide">
          <img
            src={slides[currentIndex].url}
            alt={slides[currentIndex].title}
            className="slide-image"
          />
          <div className="slide-caption">
            <h2>{slides[currentIndex].title}</h2>
            <p>{slides[currentIndex].caption}</p>
          </div>
        </div>

        <button className="nav-btn next" onClick={nextSlide} aria-label="Next Slide">
          &#10095;
        </button>
      </div>

      <div className="controls">
        <div className="dots">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          className="autoplay-btn"
          onClick={() => setIsAutoPlay((prev) => !prev)}
        >
          {isAutoPlay ? 'Pause Auto-Play' : 'Resume Auto-Play'}
        </button>
      </div>

      <p className="counter">
        Slide {currentIndex + 1} of {slides.length}
      </p>
    </div>
  );
}

export default App;
