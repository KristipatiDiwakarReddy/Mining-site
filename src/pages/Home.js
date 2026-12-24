import React from "react";
import { defaultContent as content } from "../content";
import Carousel from "./components/Carousel";
import ClientsCarousel from "./components/ClientsCarousel";
import ImagePan from "../components/ImagePan";
import { useNavigate } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import EngineeringOutlinedIcon from '@mui/icons-material/EngineeringOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import EnergySavingsLeafOutlinedIcon from '@mui/icons-material/EnergySavingsLeafOutlined';
import PictureAsPdfOutlinedIcon from '@mui/icons-material/PictureAsPdfOutlined';
import '../css/ServicesSection.css';
import '../css/Accreditations.css';

const images = [
  "/images/Top Slider/mining pictures 2.jpg",
  "/images/Top Slider/mining pictures 3.jpg",
  "/images/Top Slider/mining pictures 4.jpg",
  "/images/Top Slider/mining picture 5.jpg",
  "/images/slider-03.jpg",
  "/images/Top Slider/mining pictures 6.jpg"
];

const clientImages = [
  "/images/Clients/1.png",
  "/images/Clients/2.png",
  "/images/Clients/3.png",
  "/images/Clients/4.png",
  "/images/Clients/5.png",
  "/images/Clients/6.png",
  "/images/Clients/7.png"
];

const highlights = [
  {
    icon: <VerifiedOutlinedIcon fontSize="small" />,
    label: "ISO & OHSAS Certified",
    sub: "9001:2008 & 18001:2007"
  },
  {
    icon: <EngineeringOutlinedIcon fontSize="small" />,
    label: "Multidisciplinary Team",
    sub: "Mining, Geology & Survey"
  },
  {
    icon: <PublicOutlinedIcon fontSize="small" />,
    label: "End-to-End Lifecycle",
    sub: "Exploration to Mine Closure"
  },
  {
    icon: <EnergySavingsLeafOutlinedIcon fontSize="small" />,
    label: "Sustainable Approach",
    sub: "Safety, Environment & CSR"
  }
];

const ServicesSection = () => {
  const navigate = useNavigate();

  const handleCardClick = (service) => {
    const slug = service.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    navigate(`/services/${slug}`);
  };

  return (
    <section className="services-container">
      <div className="services-inner">
        <div className="gems-section-header">
          <span className="gems-section-eyebrow">What We Do</span>
          <h2 className="gems-section-title">{content.home.servicesHeading}</h2>
          <div className="gems-section-rule" />
        </div>
        <div className="services-grid">
          {(content.home.services || []).map((service, index) => (
            <div
              key={index}
              role="button"
              tabIndex={0}
              className="service-card"
              onClick={() => handleCardClick(service)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCardClick(service);
                }
              }}
            >
              <div className="service-image-wrap">
                <img
                  src={`/images/${service}.png`}
                  alt={service}
                  className="service-image"
                />
              </div>
              <div className="service-card-body">
                <p className="service-title">{service}</p>
                <span className="service-card-link">
                  Explore <ArrowForwardIcon sx={{ fontSize: 14 }} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export { ServicesSection };

function Home() {
  const getPdfPath = (index) => `/pdfs/accreditation${index + 1}.pdf`;

  return (
    <div>
      <Carousel images={images} />

      <section className="gems-intro-section">
        <div className="gems-intro-card">
          <div className="gems-section-header" style={{ marginBottom: 28 }}>
            <span className="gems-section-eyebrow">Global Environment &amp; Mining Services LLP</span>
            <h1 className="gems-section-title">{content.home.heading || "Welcome to Global Environment & Mining Services"}</h1>
            <div className="gems-section-rule" />
          </div>

          <div className="gems-intro-paragraphs">
            <p className="gems-intro-lead">{content.home.intro1}</p>
            <p className="gems-intro-body">{content.home.intro2}</p>
            <p className="gems-intro-body">{content.home.intro3}</p>
          </div>

          <div className="gems-intro-highlights">
            {highlights.map((item) => (
              <div key={item.label} className="gems-highlight-item">
                <div className="gems-highlight-icon">{item.icon}</div>
                <div>
                  <div className="gems-highlight-label">{item.label}</div>
                  <div className="gems-highlight-sub">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ImagePan />

      <ServicesSection />

      <section className="accreditations-section">
        <div className="accreditations-inner">
          <div className="gems-section-header">
            <span className="gems-section-eyebrow">Certifications &amp; Compliance</span>
            <h2 className="gems-section-title">Our Accreditations</h2>
            <div className="gems-section-rule" />
          </div>
          <div className="accreditations-grid">
            {[...Array(12)].map((_, index) => (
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

      <section className="gems-clients-section">
        <div className="gems-container">
          <div className="gems-section-header">
            <span className="gems-section-eyebrow">Trusted Partners</span>
            <h2 className="gems-section-title">Our Clients</h2>
            <div className="gems-section-rule" />
          </div>
          <div className="gems-clients-frame">
            <ClientsCarousel images={clientImages} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;