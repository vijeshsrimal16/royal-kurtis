"use client";

import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";

import Container from "../../ui/container";

import AnnouncementBar from "./AnnouncementBar";
import Logo from "./Logo";
import Navigation from "./Navigation";
import SearchBar from "./SearchBar";
import NavbarActions from "./NavbarActions";
import MobileDrawer from "./MobileDrawer";

export default function Navbar() {
  return (
    <>
      <AnnouncementBar />

      <AppBar
        position="sticky"
        elevation={0}
        color="inherit"
        sx={{
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container>
          <Toolbar
            disableGutters
            sx={{
              height: 88,
              display: "flex",
              justifyContent: "space-between",
              gap: 3,
            }}
          >
            {/* Mobile Menu */}
            <Box
              sx={{
                display: {
                  xs: "flex",
                  md: "none",
                },
              }}
            >
              <MobileDrawer />
            </Box>

            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <Navigation />

            {/* Push Right */}
            <Box sx={{ flexGrow: 1 }} />

            {/* Search */}
            <SearchBar />

            {/* Actions */}
            <NavbarActions />
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}