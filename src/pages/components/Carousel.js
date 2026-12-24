// src/pages/components/Carousel.js
import React, { useState, useEffect, useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Carousel = ({ images }) => {
  const [current, setCurrent] = useState(0);
  const count = images ? images.length : 0;

  const prevSlide = useCallback(() => {
    if (!count) return;
    setCurrent((prev) => (prev === 0 ? count - 1 : prev - 1));
  }, [count]);

  const nextSlide = useCallback(() => {
    if (!count) return;
    setCurrent((prev) => (prev === count - 1 ? 0 : prev + 1));
  }, [count]);

  useEffect(() => {
    if (count <= 1) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [count, nextSlide]);

  if (!count) return null;

  return (
    <div className="gems-hero-carousel" role="region" aria-label="Featured mining photography">
      {images.map((src, idx) => (
        <div
          key={`${src}-${idx}`}
          className={`gems-hero-slide${idx === current ? " gems-hero-slide--active" : ""}`}
        >
          <img
            src={src}
            alt={`Mining operations slide ${idx + 1}`}
            className="gems-hero-image"
          />
        </div>
      ))}

      <div className="gems-hero-scrim" />

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="gems-hero-arrow gems-hero-arrow--left"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="gems-hero-arrow gems-hero-arrow--right"
          >
            <FaChevronRight />
          </button>

          <div className="gems-hero-dots" role="tablist" aria-label="Select slide">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === current}
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setCurrent(idx)}
                className={`gems-hero-dot${idx === current ? " gems-hero-dot--active" : ""}`}
              />
            ))}
          </div>
        </>
      )}

      <div className="gems-hero-bottom-bar" />
    </div>
  );
};

export default Carousel;
