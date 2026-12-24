import React from 'react';
import Carousel from "./components/Carousel";
import { useParams, Link } from 'react-router-dom';
import { Box, Typography, Avatar, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import slide1 from "../images/slider-02.jpg";
import slide2 from "../images/slider-03.jpg";
import { defaultContent } from '../content';

const images = [slide1, slide2];

function TeamMember() {
  const { name } = useParams();
  const teamMembers = defaultContent.about && defaultContent.about.teamMembers;
  const member = teamMembers && teamMembers[name];

  if (!member) {
    return (
      <div className="gems-section" style={{ minHeight: "60vh", paddingTop: "130px", textAlign: "center" }}>
        <Typography variant="h5" sx={{ color: "var(--brand-900)", fontWeight: 700, mb: 2 }}>
          Team member not found.
        </Typography>
        <Link to="/about" style={{ color: "var(--brand-700)", fontWeight: 600 }}>
          Back to About Us
        </Link>
      </div>
    );
  }

  const accordionSx = {
    boxShadow: "none",
    border: "1px solid #dde2da",
    borderRadius: "10px !important",
    mb: 1.5,
    overflow: "hidden",
    "&::before": { display: "none" },
    "& .MuiAccordionSummary-root": {
      backgroundColor: "#f5f6f3",
      minHeight: 54,
      "&:hover": { backgroundColor: "#eef6f2" }
    },
    "& .MuiAccordionSummary-root.Mui-expanded": {
      backgroundColor: "#eef6f2",
      borderBottom: "1px solid #dde2da"
    }
  };

  return (
    <div>
      <Carousel images={images} />

      <section className="gems-section gems-section--page">
        <div className="gems-container" style={{ maxWidth: 980 }}>
          <div style={{ marginBottom: 20 }}>
            <Link
              to="/about"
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
              <ArrowBackIcon sx={{ fontSize: 16 }} /> Back to Management Team
            </Link>
          </div>

          <Box
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              backgroundColor: '#ffffff',
              border: '1px solid #dde2da',
              borderTop: '4px solid #165a42',
              borderRadius: '16px',
              boxShadow: '0 6px 24px rgba(11, 46, 34, 0.06)',
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'center', md: 'flex-start' },
              gap: { xs: 3, md: 5 }
            }}
          >
            <Avatar
              src={member.image}
              alt={member.name}
              sx={{
                width: { xs: 132, md: 184 },
                height: { xs: 132, md: 184 },
                border: "5px solid #eef6f2",
                boxShadow: "0 8px 20px rgba(11, 46, 34, 0.14)",
                flexShrink: 0
              }}
            />
            <Box sx={{ flex: 1, width: '100%' }}>
              <Typography
                sx={{
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#b4690e",
                  mb: 0.75
                }}
              >
                Leadership Profile
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: "var(--font-display)",
                  color: "#0b2e22",
                  fontWeight: 800,
                  fontSize: { xs: "1.6rem", md: "2rem" },
                  mb: 3
                }}
              >
                {member.name}
              </Typography>

              <Accordion defaultExpanded sx={accordionSx}>
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#114232" }} />}>
                  <Typography sx={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0b2e22" }}>
                    Biography
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 2.5 }}>
                  <Typography sx={{ color: "#43504b", lineHeight: 1.75, whiteSpace: "pre-line" }}>
                    {member.biography}
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion sx={accordionSx}>
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#114232" }} />}>
                  <Typography sx={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0b2e22" }}>
                    Expertise
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 2.5 }}>
                  {Array.isArray(member.expertise) ? (
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                      {member.expertise.map((item, idx) => (
                        <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#43504b", lineHeight: 1.6 }}>
                          <CheckCircleOutlineIcon sx={{ fontSize: 18, color: "#165a42", mt: 0.3, flexShrink: 0 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Typography sx={{ color: "#43504b", lineHeight: 1.7 }}>{member.expertise}</Typography>
                  )}
                </AccordionDetails>
              </Accordion>

              <Accordion sx={accordionSx}>
                <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#114232" }} />}>
                  <Typography sx={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "#0b2e22" }}>
                    Position
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 2.5 }}>
                  {Array.isArray(member.position) ? (
                    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                      {member.position.map((item, idx) => (
                        <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "#43504b", lineHeight: 1.6 }}>
                          <CheckCircleOutlineIcon sx={{ fontSize: 18, color: "#b4690e", mt: 0.3, flexShrink: 0 }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Typography sx={{ color: "#43504b", lineHeight: 1.7 }}>{member.position}</Typography>
                  )}
                </AccordionDetails>
              </Accordion>
            </Box>
          </Box>
        </div>
      </section>
    </div>
  );
}

export default TeamMember;
