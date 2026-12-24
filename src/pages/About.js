import React from 'react';
import { Box, Typography, Card, Avatar, Button } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Carousel from "./components/Carousel";
import { useNavigate } from 'react-router-dom';
import { defaultContent as content } from "../content";

const images = [
  "/images/Top Slider/mining pictures 2.jpg",
  "/images/Top Slider/mining pictures 3.jpg",
  "/images/Top Slider/mining pictures 4.jpg",
  "/images/Top Slider/mining picture 5.jpg",
  "/images/slider-03.jpg",
  "/images/Top Slider/mining pictures 6.jpg"
];

function About() {
  const navigate = useNavigate();

  return (
    <div>
      <Carousel images={images} />

      <section className="gems-section gems-section--page">
        <div className="gems-container">
          {/* Who Are We Card */}
          <Box
            sx={{
              backgroundColor: "#ffffff",
              border: "1px solid #dde2da",
              borderRadius: "16px",
              boxShadow: "0 4px 16px rgba(11, 46, 34, 0.05)",
              p: { xs: 3, md: 5 },
              mb: 6
            }}
          >
            <div className="gems-section-header" style={{ marginBottom: 28 }}>
              <span className="gems-section-eyebrow">About GEMS</span>
              <h1 className="gems-section-title">{content.about.whoAreWe}</h1>
              <div className="gems-section-rule" />
            </div>

            <div className="gems-intro-paragraphs">
              <p className="gems-intro-lead">{content.about.intro}</p>
              <p className="gems-intro-body">{content.about.staffNote}</p>
            </div>
          </Box>

          {/* Management Team Section */}
          <div className="gems-section-header">
            <span className="gems-section-eyebrow">Leadership</span>
            <h2 className="gems-section-title">{content.about.managementTeamHeading}</h2>
            <div className="gems-section-rule" />
          </div>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                md: "repeat(3, minmax(0, 1fr))"
              },
              gap: 3,
              alignItems: "stretch"
            }}
          >
            {content.about.team.map((member) => (
              <Card
                key={member.name}
                elevation={0}
                sx={{
                  width: '100%',
                  borderRadius: "16px",
                  border: "1px solid #dde2da",
                  backgroundColor: "#ffffff",
                  boxShadow: "0 2px 10px rgba(11, 46, 34, 0.05)",
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  p: 3.5,
                  transition: "transform 260ms ease, box-shadow 260ms ease, border-color 260ms ease",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "4px",
                    background: "linear-gradient(90deg, #165a42, #d4821b)"
                  },
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 12px 28px rgba(11, 46, 34, 0.11)",
                    borderColor: "#c0c8bc"
                  }
                }}
              >
                <Avatar
                  src={member.image}
                  alt={member.name}
                  sx={{
                    width: 124,
                    height: 124,
                    mb: 2.5,
                    border: "4px solid #eef6f2",
                    boxShadow: "0 4px 14px rgba(11, 46, 34, 0.14)"
                  }}
                />
                <Typography
                  variant="h6"
                  align="center"
                  sx={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    color: "#0b2e22",
                    fontSize: "1.1rem",
                    mb: 0.5
                  }}
                >
                  {member.name}
                </Typography>
                <Typography
                  variant="subtitle2"
                  align="center"
                  sx={{
                    color: "#b4690e",
                    fontWeight: 700,
                    fontSize: "0.76rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    mb: 1.5
                  }}
                >
                  {member.title}
                </Typography>
                <Box
                  sx={{
                    backgroundColor: "#eef6f2",
                    color: "#114232",
                    borderRadius: "999px",
                    px: 1.75,
                    py: 0.6,
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    textAlign: "center",
                    mb: 2.5,
                    lineHeight: 1.4
                  }}
                >
                  {member.details}
                </Box>
                <Button
                  variant="contained"
                  size="small"
                  endIcon={<ArrowForwardIcon fontSize="small" />}
                  onClick={() => navigate(`/team/${member.key}`)}
                  sx={{
                    mt: 'auto',
                    backgroundColor: "#114232",
                    color: "#ffffff",
                    textTransform: "none",
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    borderRadius: "8px",
                    px: 2.25,
                    py: 1,
                    boxShadow: "none",
                    "&:hover": {
                      backgroundColor: "#165a42",
                      boxShadow: "0 4px 12px rgba(17, 66, 50, 0.22)"
                    }
                  }}
                >
                  More about {member.name.split(' ')[0]}
                </Button>
              </Card>
            ))}
          </Box>
        </div>
      </section>
    </div>
  );
}

export default About;