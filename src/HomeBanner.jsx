import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import './home-banner.css';

function HomeBanner({ slides }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (isPaused || reduceMotion) return undefined;

    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 2500);

    return () => window.clearInterval(intervalId);
  }, [isPaused, reduceMotion, slides.length]);

  return (
    <section
      className="home-banner"
      role="region"
      aria-label="Sai Mahalakshmi Gardens banner"
      aria-roledescription="carousel"
    >
      <div
        className="home-banner-track"
        style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        aria-live="off"
      >
        {slides.map((slide, index) => (
          <div
            className="home-banner-slide"
            key={slide.src}
            aria-hidden={activeSlide !== index}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              style={{ objectFit: slide.fit }}
              loading={index === 0 ? 'eager' : 'lazy'}
              fetchPriority={index === 0 ? 'high' : 'auto'}
              decoding="async"
            />
          </div>
        ))}
      </div>
      {!reduceMotion && (
        <button
          className="home-banner-control"
          type="button"
          onClick={() => setIsPaused((paused) => !paused)}
          aria-label={isPaused ? 'Resume banner slideshow' : 'Pause banner slideshow'}
        >
          {isPaused ? <Play size={16}/> : <Pause size={16}/>}
        </button>
      )}
    </section>
  );
}

export default HomeBanner;
