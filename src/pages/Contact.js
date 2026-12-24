import React from "react";
import { Box, Typography, Paper, Link as MuiLink } from "@mui/material";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import SmartphoneOutlinedIcon from "@mui/icons-material/SmartphoneOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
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

const iconMap = {
  Email: <EmailOutlinedIcon sx={{ fontSize: 22 }} />,
  Telephone: <PhoneOutlinedIcon sx={{ fontSize: 22 }} />,
  "Mobile Number": <SmartphoneOutlinedIcon sx={{ fontSize: 22 }} />,
  WhatsApp: <WhatsAppIcon sx={{ fontSize: 22 }} />,
  Website: <LanguageOutlinedIcon sx={{ fontSize: 22 }} />
};

const addressIconMap = {
  "Head Office": <HomeWorkOutlinedIcon sx={{ fontSize: 24 }} />,
  "Bengaluru Office": <LocationCityOutlinedIcon sx={{ fontSize: 24 }} />
};

const contactDetails = (content.contact.contactDetails || []).map(item => ({
  ...item,
  icon: iconMap[item.label] || null
}));

const addressDetails = (content.contact.addressDetails || []).map(item => ({
  ...item,
  icon: addressIconMap[item.label] || null
}));

const Contact = () => {
  return (
    <div>
      <Carousel images={images} />

      <section className="gems-section gems-section--page">
        <div className="gems-container" style={{ maxWidth: 1080 }}>
          <div className="gems-section-header">
            <span className="gems-section-eyebrow">Reach Our Team</span>
            <h1 className="gems-section-title">{content.contact.heading}</h1>
            <div className="gems-section-rule" />
          </div>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: "16px",
              border: "1px solid #dde2da",
              borderTop: "4px solid #165a42",
              background: "#ffffff",
              boxShadow: "0 6px 24px rgba(11, 46, 34, 0.05)"
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
                gap: 2.5
              }}
            >
              {contactDetails.map((item) => (
                <Box
                  key={item.label}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    p: 2.25,
                    borderRadius: "12px",
                    backgroundColor: "#f5f6f3",
                    border: "1px solid #dde2da",
                    height: "100%",
                    transition: "border-color 180ms ease, background 180ms ease",
                    "&:hover": {
                      borderColor: "#1e7354",
                      backgroundColor: "#eef6f2"
                    }
                  }}
                >
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: "10px",
                      backgroundColor: "#eef6f2",
                      color: item.label === "WhatsApp" ? "#1e7d45" : "#114232",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid #d8ebe2",
                      flexShrink: 0
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "#687570",
                        mb: 0.25
                      }}
                    >
                      {item.label}
                    </Typography>
                    <MuiLink
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      underline="hover"
                      sx={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "#0b2e22",
                        wordBreak: "break-word"
                      }}
                    >
                      {item.value}
                    </MuiLink>
                  </Box>
                </Box>
              ))}
            </Box>

            <Box sx={{ mt: 5, pt: 4, borderTop: "1px solid #dde2da" }}>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  color: "#0b2e22",
                  mb: 2.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 1.25
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: 4,
                    height: 22,
                    borderRadius: 2,
                    background: "#d4821b"
                  }}
                />
                Our Offices
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
                  gap: 2.5
                }}
              >
                {addressDetails.map((item) => (
                  <Box
                    key={item.label}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 2,
                      p: 2.75,
                      borderRadius: "12px",
                      backgroundColor: "#fdf7ec",
                      border: "1px solid #f0dfc1",
                      height: "100%"
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "10px",
                        backgroundColor: "#ffffff",
                        color: "#b4690e",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        border: "1px solid #f0dfc1",
                        flexShrink: 0
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="subtitle1"
                        sx={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 700,
                          color: "#0b2e22",
                          mb: 0.75
                        }}
                      >
                        {item.label}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: "#43504b",
                          fontSize: "0.92rem",
                          lineHeight: 1.7
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Paper>
        </div>
      </section>
    </div>
  );
};

export default Contact;