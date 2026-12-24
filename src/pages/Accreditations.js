import React from 'react';
import Carousel from "./components/Carousel";
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import "../css/Accreditations.css";
import { defaultContent as content } from "../content";

const images = [
  "/images/Top Slider/mining pictures 2.jpg",
  "/images/Top Slider/mining pictures 3.jpg",
  "/images/Top Slider/mining pictures 4.jpg",
  "/images/Top Slider/mining picture 5.jpg",
  "/images/slider-03.jpg",
  "/images/Top Slider/mining pictures 6.jpg"
];

function Accreditations() {
  const getPdfPath = (index) => `/pdfs/accreditation${index + 1}.pdf`;

  return (
    <div>
      <Carousel images={images} />
      <section className="accreditations-section" style={{ backgroundColor: "var(--bg-page)", borderTop: "none" }}>
        <div className="accreditations-inner">
          <div className="gems-section-header">
            <span className="gems-section-eyebrow">Standards &amp; Recognition</span>
            <h1 className="gems-section-title">{content.accreditations.heading}</h1>
            <div className="gems-section-rule" />
            {content.accreditations.paragraph && (
              <p className="gems-section-subtitle">{content.accreditations.paragraph}</p>
            )}
          </div>
          <div className="accreditations-grid">
            {[...Array(content.accreditations.count)].map((_, index) => (
              <a
                key={index}
                href={getPdfPath(index)}
                target="_blank"
                rel="noopener noreferrer"
                className="accreditation-card"
              >
                <div className="accreditation-image-wrap">
                  <img
                    src={`/images/accreditation/accreditation${index + 1}.jpg`}
                    alt={`Accreditation ${index + 1}`}
                    className="accreditation-image"
                  />
                </div>
                <span className="accreditation-cta">
                  <PictureAsPdfOutlinedIcon sx={{ fontSize: 14 }} /> View Certificate
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Accreditations;