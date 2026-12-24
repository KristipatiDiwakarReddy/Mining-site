// src/pages/components/ClientsCarousel.js
import React, { useState, useEffect, useCallback } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const ClientsCarousel = ({ images }) => {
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
    <div style={styles.carouselContainer}>
      <div style={styles.imageStage}>
        {images.map((src, idx) => (
          <img
            key={`${src}-${idx}`}
            src={src}
            alt={`Client partners group ${idx + 1}`}
            style={{
              ...styles.image,
              opacity: idx === current ? 1 : 0,
              pointerEvents: idx === current ? "auto" : "none"
            }}
          />
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous clients"
            style={{ ...styles.arrow, left: "-42px" }}
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next clients"
            style={{ ...styles.arrow, right: "-42px" }}
          >
            <FaChevronRight />
          </button>

          <div style={styles.dots}>
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`View client group ${idx + 1}`}
                onClick={() => setCurrent(idx)}
                style={{
                  ...styles.dot,
                  width: idx === current ? "22px" : "8px",
                  backgroundColor: idx === current ? "#165a42" : "#c0c8bc"
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const styles = {
  carouselContainer: {
    position: "relative",
    width: "100%"
  },
  imageStage: {
    position: "relative",
    width: "100%",
    minHeight: "120px",
    aspectRatio: "6 / 1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden"
  },
  image: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "contain",
    transition: "opacity 500ms ease"
  },
  arrow: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    backgroundColor: "#eef6f2",
    color: "#114232",
    border: "1px solid #dde2da",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    zIndex: 2,
    fontSize: "0.85rem",
    transition: "background 180ms ease, color 180ms ease"
  },
  dots: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "7px",
    marginTop: "16px"
  },
  dot: {
    height: "8px",
    borderRadius: "999px",
    border: "none",
    padding: 0,
    cursor: "pointer",
    transition: "width 200ms ease, background-color 200ms ease"
  }
};

export default ClientsCarousel;
