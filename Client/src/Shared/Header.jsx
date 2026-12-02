import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Container,
} from "@mui/material";
import WidgetsIcon from "@mui/icons-material/Widgets";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
const NAV_ITEMS = ["Home", "Categorties", "Products", "Contact", "Login"];
const NAV_LINKS = ["/", "/categories", "/products", "/contact", "/login"];
const USER_SETTINGS = ["Register", "Account", "Dashboard", "Logout"];
const USER_SETTINGS_LINKS = ["/register", "Account", "Dashboard", "Logout"];
// const links = [
//   {
//     item: "home",
//     link: "/",
//   },
//   {
//     item: "categories",
//     link: "/categories",
//   },
// ];
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const navigate = useNavigate();
  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  // Mobile Drawer Content
  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", width: 240 }}>
      <Typography variant="h6" sx={{ my: 2, fontWeight: "bold" }}>
        MyStore
      </Typography>
      <List>
        {NAV_ITEMS.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton sx={{ textAlign: "center" }}>
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        color="primary"
        elevation={1}
        sx={{ bgcolor: "GrayText" }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            {/* Mobile Hamburger Button */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: "none" } }}
            >
              <MenuIcon />
            </IconButton>

            {/* Brand / Logo */}
            <Typography
              variant="h6"
              component="a"
              href="/"
              sx={{
                mr: 4,
                fontWeight: 700,
                letterSpacing: ".1rem",
                color: "inherit",
                textDecoration: "none",
                flexGrow: { xs: 1, md: 0 },
              }}
            >
              <Box
                component={"img"}
                sx={{ width: "70px", height: "70px", borderRadius: 3 }}
                src="/logo.png"
              />
            </Typography>

            {/* Desktop Navigation Links */}
            <Box
              sx={{ flexGrow: 1, display: { xs: "none", md: "flex" }, gap: 1 }}
            >
              {NAV_ITEMS.map((item, idx) => (
                <Button
                  key={item}
                  sx={{
                    color: "white",
                    textTransform: "none",
                    fontSize: "1rem",
                  }}
                  onClick={() => navigate(`${NAV_LINKS[idx]}`)}
                >
                  {item}
                </Button>
              ))}
            </Box>

            {/* User Avatar & Dropdown Menu */}
            <Box sx={{ flexGrow: 0 }}>
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <WidgetsIcon />
              </IconButton>
              <Menu
                sx={{ mt: "45px" }}
                anchorEl={anchorElUser}
                anchorOrigin={{ vertical: "top", horizontal: "right" }}
                keepMounted
                transformOrigin={{ vertical: "top", horizontal: "right" }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
              >
                {USER_SETTINGS.map((setting, idx) => (
                  <MenuItem key={setting} onClick={handleCloseUserMenu}>
                    <Button
                      textAlign="center"
                      onClick={() => navigate(`${USER_SETTINGS_LINKS[idx]}`)}
                    >
                      {setting}
                    </Button>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // Better mobile performance
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
