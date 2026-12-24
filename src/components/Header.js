import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useTheme,
  useMediaQuery,
  Tabs,
  Tab,
  Menu,
  MenuItem,
  Divider,
  Typography
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Link, useLocation } from "react-router-dom";
import { defaultContent as content } from "../content";

const navItems = (content.header.nav || []).map(item => ({
  ...item,
  subItems: item.label === "Services" ? (content.header.servicesDropdown || []) : undefined
}));

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const location = useLocation();
  const [selectedTab, setSelectedTab] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let currentTabIndex = navItems.findIndex(item => item.path === location.pathname);
    if (currentTabIndex === -1 && location.pathname.startsWith("/services/")) {
      currentTabIndex = navItems.findIndex(item => item.path === "/services");
    } else if (currentTabIndex === -1 && location.pathname.startsWith("/team/")) {
      currentTabIndex = navItems.findIndex(item => item.path === "/about");
    }
    setSelectedTab(currentTabIndex === -1 ? false : currentTabIndex);
  }, [location.pathname]);

  const toggleDrawer = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleServicesHover = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const isLoginRoute = location.pathname === "/login";
  const solidHeader = scrolled || isLoginRoute;

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        className="gems-header-appbar"
        sx={{
          backgroundColor: solidHeader
            ? "rgba(11, 46, 34, 0.96)"
            : "rgba(11, 46, 34, 0.56)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: solidHeader
            ? "2px solid #d4821b"
            : "1px solid rgba(255, 255, 255, 0.16)",
          boxShadow: solidHeader ? "0 6px 24px rgba(7, 30, 22, 0.24)" : "none",
          zIndex: 1200
        }}
      >
        <Toolbar
          sx={{
            maxWidth: "1360px",
            width: "100%",
            mx: "auto",
            minHeight: { xs: 64, md: 74 },
            px: { xs: 1.5, sm: 2, lg: 3 },
            justifyContent: "space-between",
            gap: { xs: 1, md: 1.5, lg: 2 },
            boxSizing: "border-box"
          }}
        >
          <Link to="/" className="gems-header-brand" style={{ color: "#ffffff" }}>
            <span className="gems-logo-badge">
              <img
                src={require("../logo.jpg")}
                alt="GEMS Logo"
                className="gems-logo-img"
              />
            </span>
            <span className="gems-brand-text">
              <span className="gems-brand-title gems-brand-title--full" style={{ color: "#ffffff" }}>
                {content.header.title || "Loading..."}
              </span>
              <span className="gems-brand-title gems-brand-title--short" style={{ color: "#ffffff" }}>
                GEMS LLP
              </span>
              <span className="gems-brand-subtitle" style={{ color: "rgba(255,255,255,0.8)" }}>
                ISO Certified Consultancy
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Tabs
              value={selectedTab}
              variant="standard"
              textColor="inherit"
              TabIndicatorProps={{
                style: {
                  backgroundColor: "#e5a03f",
                  height: 3,
                  borderRadius: "3px 3px 0 0"
                }
              }}
              sx={{
                flexShrink: 0,
                minHeight: 74,
                overflow: "visible",
                "& .MuiTabs-scroller": {
                  overflow: "visible !important"
                },
                "& .MuiTabs-flexContainer": {
                  alignItems: "center",
                  height: "100%",
                  gap: { md: 0.25, lg: 0.5 }
                },
                "& .MuiTab-root": {
                  textTransform: "none",
                  fontFamily: "var(--font-body)",
                  fontSize: { md: "0.86rem", lg: "0.92rem" },
                  fontWeight: 500,
                  letterSpacing: "0.01em",
                  color: "rgba(255, 255, 255, 0.88) !important",
                  opacity: 1,
                  minWidth: "auto",
                  whiteSpace: "nowrap",
                  px: { md: 1.15, lg: 1.6 },
                  minHeight: 74,
                  transition: "color 180ms ease"
                },
                "& .MuiTab-root:hover": {
                  color: "#ffffff !important"
                },
                "& .Mui-selected": {
                  color: "#ffffff !important",
                  fontWeight: 600
                }
              }}
            >
              {navItems.map((item) =>
                item.subItems && item.subItems.length > 0 ? (
                  <Box
                    key={item.label}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      position: "relative",
                      height: "100%",
                      flexShrink: 0
                    }}
                  >
                    <Tab
                      label={item.label}
                      component={Link}
                      to={item.path}
                      sx={{ pr: { md: 0.5, lg: 0.75 } }}
                    />
                    <IconButton
                      size="small"
                      onClick={handleServicesHover}
                      aria-label="Open services menu"
                      sx={{
                        color: "rgba(255, 255, 255, 0.86)",
                        p: 0.25,
                        ml: -0.75,
                        mr: { md: 0.25, lg: 0.5 },
                        "&:hover": {
                          color: "#e5a03f",
                          backgroundColor: "rgba(255, 255, 255, 0.08)"
                        }
                      }}
                      aria-owns={anchorEl ? "services-menu" : undefined}
                      aria-haspopup="true"
                    >
                      <KeyboardArrowDownIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ) : (
                  <Tab
                    key={item.label}
                    label={item.label}
                    component={Link}
                    to={item.path}
                  />
                )
              )}
            </Tabs>
          )}

          {/* Hamburger Icon */}
          {isMobile && (
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <IconButton
                onClick={toggleDrawer}
                edge="end"
                aria-label="Open navigation menu"
                sx={{
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.28)",
                  borderRadius: "8px",
                  p: 0.9
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Services Menu for Desktop */}
      <Menu
        id="services-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        MenuListProps={{
          onMouseLeave: handleMenuClose,
          autoFocusItem: false,
          sx: { py: 0.75 }
        }}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{
          elevation: 8,
          sx: {
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            border: "1px solid #dde2da",
            borderTop: "3px solid #d4821b",
            minWidth: 200,
            mt: 0.5,
            boxShadow: "0 12px 32px rgba(11, 46, 34, 0.16)"
          }
        }}
      >
        {(content.header.servicesDropdown || []).map(sub => (
          <MenuItem
            key={sub.label}
            component={Link}
            to={sub.path}
            onClick={handleMenuClose}
            sx={{
              color: "#17201d",
              fontFamily: "var(--font-display)",
              fontSize: "0.84rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              py: 1.25,
              px: 2.25,
              transition: "background 150ms ease, color 150ms ease",
              "&:hover": {
                backgroundColor: "#eef6f2",
                color: "#114232"
              }
            }}
          >
            {sub.label}
          </MenuItem>
        ))}
      </Menu>

      {/* Drawer for Mobile */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: "#0b2e22",
            color: "#ffffff"
          }
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2.5,
            py: 2,
            borderBottom: "1px solid rgba(255,255,255,0.12)"
          }}
        >
          <Typography
            sx={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.95rem",
              color: "#e5a03f",
              letterSpacing: "0.06em",
              textTransform: "uppercase"
            }}
          >
            Navigation
          </Typography>
          <IconButton onClick={toggleDrawer} aria-label="Close menu" sx={{ color: "#ffffff" }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
        <List sx={{ px: 1.5, py: 1.5 }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <React.Fragment key={item.label}>
                <ListItem
                  button
                  component={Link}
                  to={item.path}
                  onClick={toggleDrawer}
                  sx={{
                    borderRadius: "8px",
                    mb: 0.5,
                    backgroundColor: isActive ? "rgba(229, 160, 63, 0.16)" : "transparent",
                    borderLeft: isActive ? "3px solid #e5a03f" : "3px solid transparent",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.08)"
                    }
                  }}
                >
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      sx: {
                        color: "#ffffff",
                        fontFamily: "var(--font-display)",
                        fontWeight: isActive ? 700 : 500,
                        fontSize: "0.96rem"
                      }
                    }}
                  />
                </ListItem>
                {item.subItems && item.subItems.length > 0 && (
                  <Box sx={{ mb: 0.75 }}>
                    {item.subItems.map((subItem) => (
                      <ListItem
                        key={subItem.label}
                        button
                        component={Link}
                        to={subItem.path}
                        sx={{
                          pl: 4,
                          py: 0.75,
                          borderRadius: "8px",
                          "&:hover": {
                            backgroundColor: "rgba(255,255,255,0.08)"
                          }
                        }}
                        onClick={toggleDrawer}
                      >
                        <ListItemText
                          primary={subItem.label}
                          primaryTypographyProps={{
                            sx: {
                              color: "rgba(255,255,255,0.76)",
                              fontSize: "0.82rem",
                              fontWeight: 600,
                              letterSpacing: "0.06em"
                            }
                          }}
                        />
                      </ListItem>
                    ))}
                    <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", my: 1 }} />
                  </Box>
                )}
              </React.Fragment>
            );
          })}
        </List>
      </Drawer>
    </>
  );
};

export default Header;
