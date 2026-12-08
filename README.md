# Ex05 Image Carousel
## Date:08/12/2026

## AIM
To create a Image Carousel using React 

## ALGORITHM
### STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

### Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

### Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo:
currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image:
currentIndex = (currentIndex - 1 + images.length) % images.length;

### Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

### Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM
App.jsx
```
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
```
App.css
```
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #121212;
  color: #f5f5f5;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

.app-container {
  width: 100%;
  max-width: 820px;
  padding: 20px;
  text-align: center;
}

h1 {
  margin-bottom: 20px;
  font-size: 1.6rem;
}

.carousel-wrapper {
  position: relative;
  width: 100%;
  height: 440px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
  background-color: #1e1e1e;
}

.slide {
  width: 100%;
  height: 100%;
  position: relative;
}

.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.slide-caption {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 18px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.85));
  text-align: left;
}

.slide-caption h2 {
  font-size: 1.25rem;
  margin-bottom: 4px;
}

.slide-caption p {
  font-size: 0.9rem;
  color: #cccccc;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(0, 0, 0, 0.55);
  color: #ffffff;
  border: none;
  font-size: 1.5rem;
  padding: 12px 16px;
  cursor: pointer;
  border-radius: 50%;
  z-index: 10;
  transition: background-color 0.2s ease;
}

.nav-btn:hover {
  background-color: rgba(0, 0, 0, 0.85);
}

.prev {
  left: 14px;
}

.next {
  right: 14px;
}

.controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  padding: 0 8px;
}

.dots {
  display: flex;
  gap: 10px;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: none;
  background-color: #555555;
  cursor: pointer;
  transition: transform 0.2s, background-color 0.2s;
}

.dot.active {
  background-color: #61dafb;
  transform: scale(1.25);
}

.autoplay-btn {
  background-color: #2b2b2b;
  color: #ffffff;
  border: 1px solid #444444;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
}

.autoplay-btn:hover {
  background-color: #3a3a3a;
}

.counter {
  margin-top: 12px;
  font-size: 0.9rem;
  color: #aaaaaa;
}
```

## OUTPUT
![alt text](image.png)

## RESULT
The program for creating Image Carousel using React is executed successfully.