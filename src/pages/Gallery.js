import React from 'react';
import MultiCarousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import Carousel from "./components/Carousel";
import { defaultContent as content } from "../content";

const images = [
  "/images/Top Slider/mining pictures 2.jpg",
  "/images/Top Slider/mining pictures 3.jpg",
  "/images/Top Slider/mining pictures 4.jpg",
  "/images/Top Slider/mining picture 5.jpg",
  "/images/slider-03.jpg",
  "/images/Top Slider/mining pictures 6.jpg"
];

const responsive = {
  superLargeDesktop: { breakpoint: { max: 4000, min: 1200 }, items: 4 },
  desktop: { breakpoint: { max: 1200, min: 900 }, items: 3 },
  tablet: { breakpoint: { max: 900, min: 600 }, items: 2 },
  mobile: { breakpoint: { max: 600, min: 0 }, items: 1 }
};

const galleryTitles = content.gallery.galleryTitles;

const galleryImages1 = [
  '/images/slider-02.jpg',
  '/images/slider-03.jpg',
  '/images/MINING.png',
  '/images/SURVEY.png',
  '/images/ENVIRONMENT.png',
  '/images/LABORATORY.png',
  '/images/GEOLOGY.png',
];
const galleryImages2 = [
  '/images/Industry Images/Extra-1.webp',
  '/images/Industry Images/Extra-2.jpg',
  '/images/Industry Images/Extra-3.webp',
  '/images/Industry Images/Extra-4.jpg',
  '/images/Industry Images/Extra-5.jpg',
  '/images/Industry Images/Extra-6.jpg',
  '/images/Industry Images/Extra-7.avif',
  '/images/Industry Images/Extra-8.webp',
];
const galleryImages3 = [
  '/images/Instruments/(Gas Chromatography) Perkinelmer.png',
  '/images/Instruments/AAQ Monitoring Air.jpg',
  '/images/Instruments/AAS (Atomic Absorption Spectroscopy).jpg',
  '/images/Instruments/AAS PE-AAnalyst.jpg',
  '/images/Instruments/aluminium-benzene-sampler.jpg',
  '/images/Instruments/Autoclave (Triple wall Vertical Hi-Pressure-Nut).jpeg',
];
const galleryImages4 = [
  '/images/Industry Images/Extra-1.webp',
  '/images/Industry Images/Extra-2.jpg',
  '/images/Industry Images/Extra-3.webp',
  '/images/Industry Images/Extra-4.jpg',
  '/images/Industry Images/Extra-5.jpg',
  '/images/Industry Images/Extra-6.jpg',
  '/images/Industry Images/Extra-7.avif',
  '/images/Industry Images/Extra-8.webp',
];

const Gallery = () => (
  <div>
    <Carousel images={images} />
    <section className="gems-section gems-section--page">
      <div className="gems-container">
        <div className="gems-section-header">
          <span className="gems-section-eyebrow">Field &amp; Facility Showcase</span>
          <h1 className="gems-section-title">{content.gallery.heading}</h1>
          <div className="gems-section-rule" />
        </div>

        {[
          galleryImages1,
          galleryImages2,
          galleryImages3,
          galleryImages4
        ].map((groupImages, idx) => (
          <div key={idx} className="gems-gallery-group gems-multi-carousel">
            <div className="gems-gallery-group-header">
              <h2 className="gems-gallery-group-title">{galleryTitles[idx]}</h2>
              <span className="gems-gallery-count">{groupImages.length} photos</span>
            </div>
            <MultiCarousel
              responsive={responsive}
              infinite
              autoPlay={true}
              autoPlaySpeed={5000}
              arrows
              showDots
              containerClass={`gallery-carousel-${idx}`}
              itemClass="carousel-item-padding-40-px"
            >
              {groupImages.map((img, i) => (
                <div key={i} className="gems-gallery-tile">
                  <div className="gems-gallery-img-wrap">
                    <img
                      src={img}
                      alt={`${galleryTitles[idx]} Image ${i + 1}`}
                      className="gems-gallery-img"
                    />
                  </div>
                </div>
              ))}
            </MultiCarousel>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export default Gallery;