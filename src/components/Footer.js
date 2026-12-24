import React from "react";
import { Link } from "react-router-dom";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import { defaultContent as content } from "../content";

const Footer = () => {
  const links = (content.footer && content.footer.links) ? content.footer.links : [];
  const emailItem = (content.contact?.contactDetails || []).find(i => i.label === "Email");
  const phoneItem = (content.contact?.contactDetails || []).find(i => i.label === "Mobile Number")
    || (content.contact?.contactDetails || []).find(i => i.label === "Telephone");

  return (
    <footer className="gems-footer">
      <div className="gems-footer-inner">
        <div className="gems-footer-grid">
          <div>
            <div className="gems-footer-brand-row">
              <span className="gems-logo-badge">
                <img
                  src={require("../logo.jpg")}
                  alt="GEMS Logo"
                  className="gems-logo-img"
                />
              </span>
              <h3 className="gems-footer-brand-name">
                {content.header?.title || "Global Environment & Mining Services LLP"}
              </h3>
            </div>
            <p className="gems-footer-desc">
              {content.home?.paragraph || "International multidisciplinary consultancy offering sustainable solutions in mining engineering, geology, survey, environment, and laboratory analysis."}
            </p>
          </div>

          <div>
            <h4 className="gems-footer-heading">Quick Links</h4>
            <div className="gems-footer-links">
              {links.map((link) => (
                <Link key={link.label} to={link.path} className="gems-footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="gems-footer-heading">Get in Touch</h4>
            <div className="gems-footer-contact-list">
              {emailItem && (
                <div className="gems-footer-contact-item">
                  <EmailOutlinedIcon sx={{ fontSize: 18, color: "#e5a03f", mt: 0.25 }} />
                  <a href={emailItem.link}>{emailItem.value}</a>
                </div>
              )}
              {phoneItem && (
                <div className="gems-footer-contact-item">
                  <PhoneOutlinedIcon sx={{ fontSize: 18, color: "#e5a03f", mt: 0.25 }} />
                  <a href={phoneItem.link}>{phoneItem.value}</a>
                </div>
              )}
              <div className="gems-footer-contact-item">
                <LocationOnOutlinedIcon sx={{ fontSize: 18, color: "#e5a03f", mt: 0.25 }} />
                <span>Hosapete &amp; Bengaluru, Karnataka, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="gems-footer-bottom">
          <p className="gems-footer-copy">
            {content.footer && content.footer.copyright}
          </p>
          <span className="gems-footer-badge">
            ISO 9001 &amp; OHSAS 18001 Certified
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
