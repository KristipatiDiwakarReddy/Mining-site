import React from 'react';
import { ServicesSection } from '../pages/Home';
import Carousel from "./components/Carousel";

const images = [
  "/images/Top Slider/mining pictures 2.jpg",
  "/images/Top Slider/mining pictures 3.jpg",
  "/images/Top Slider/mining pictures 4.jpg",
  "/images/Top Slider/mining picture 5.jpg",
  "/images/slider-03.jpg",
  "/images/Top Slider/mining pictures 6.jpg"
];

function Services() {
  return (
    <div>
      <Carousel images={images} />
      <div style={{ paddingBottom: 24 }}>
        <ServicesSection />
      </div>
    </div>
  );
}

export default Services;