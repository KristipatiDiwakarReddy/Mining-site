import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { defaultContent as content } from '../content';
import Carousel from "../pages/components/Carousel";
import MultiCarousel from 'react-multi-carousel';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import 'react-multi-carousel/lib/styles.css';

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = content.servicesDetails[slug];

  if (!service) {
    return (
      <div className="gems-section" style={{ minHeight: "60vh", paddingTop: "130px", textAlign: "center" }}>
        <h1 className="gems-section-title">Service not found</h1>
        <Link to="/services" style={{ color: "var(--brand-700)", fontWeight: 600 }}>
          Back to Services
        </Link>
      </div>
    );
  }

  const renderDetails = (details) => {
    if (Array.isArray(details)) {
      return (
        <ul className="gems-detail-list">
          {details.map((detail, index) => (
            <li key={index} className="gems-detail-item">
              <span className="gems-detail-bullet">
                <CheckCircleOutlineIcon sx={{ fontSize: 18 }} />
              </span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      );
    } else if (typeof details === 'object' && details !== null) {
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
          {Object.entries(details).map(([section, items]) => (
            <div key={section}>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.18rem",
                  fontWeight: 700,
                  color: "var(--brand-900)",
                  margin: "0 0 14px",
                  paddingLeft: "12px",
                  borderLeft: "3px solid var(--accent-500)"
                }}
              >
                {section}
              </h3>
              <ul className="gems-detail-list">
                {items.map((item, i) => (
                  <li key={i} className="gems-detail-item">
                    <span className="gems-detail-bullet">
                      <CheckCircleOutlineIcon sx={{ fontSize: 18 }} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );
    } else {
      return null;
    }
  };

  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 1200 }, items: 4 },
    desktop: { breakpoint: { max: 1200, min: 900 }, items: 3 },
    tablet: { breakpoint: { max: 900, min: 600 }, items: 2 },
    mobile: { breakpoint: { max: 600, min: 0 }, items: 1 }
  };

  return (
    <div>
      {service.images && Array.isArray(service.images) && service.images.length > 0 && (
        <Carousel images={service.images} />
      )}

      <section className="gems-section gems-section--page">
        <div className="gems-container">
          <div style={{ marginBottom: 20 }}>
            <Link
              to="/services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                textDecoration: "none",
                color: "var(--brand-700)",
                fontWeight: 600,
                fontSize: "0.9rem"
              }}
            >
              <ArrowBackIcon sx={{ fontSize: 16 }} /> All Services
            </Link>
          </div>

          <div className="gems-section-header" style={{ marginBottom: 32 }}>
            <span className="gems-section-eyebrow">GEMS Expertise</span>
            <h1 className="gems-section-title">{service.title}</h1>
            <div className="gems-section-rule" />
            {service.description && (
              <p className="gems-section-subtitle">{service.description}</p>
            )}
          </div>

          <div className="gems-detail-card">
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.35rem",
                fontWeight: 700,
                color: "var(--brand-900)",
                margin: "0 0 22px"
              }}
            >
              Our Services Include
            </h2>
            {renderDetails(service.details)}
          </div>

          <div className="gems-gallery-group gems-multi-carousel" style={{ marginTop: 32, marginBottom: 0 }}>
            <div className="gems-gallery-group-header">
              <h2 className="gems-gallery-group-title">Gallery</h2>
              <span className="gems-gallery-count">
                {(service.galleryImages || service.images || []).length} photos
              </span>
            </div>
            <MultiCarousel
              responsive={responsive}
              infinite
              autoPlay={true}
              autoPlaySpeed={5000}
              arrows
              showDots
              containerClass="carousel-container"
              itemClass="carousel-item-padding-40-px"
            >
              {(service.galleryImages || service.images || []).map((img, idx) => (
                <div key={idx} className="gems-gallery-tile">
                  <div className="gems-gallery-img-wrap">
                    <img
                      src={img}
                      alt={`Gallery ${service.title} ${idx + 1}`}
                      className="gems-gallery-img"
                    />
                  </div>
                </div>
              ))}
            </MultiCarousel>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;