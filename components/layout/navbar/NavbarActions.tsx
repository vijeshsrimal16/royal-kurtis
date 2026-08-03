"use client";

import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";

import Badge from "@mui/material/Badge";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";

export default function NavbarActions() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      <IconButton
        sx={{
          display: {
            xs: "none",
            md: "inline-flex",
          },
        }}
      >
        <FavoriteBorderOutlinedIcon sx={{ fontSize: 26 }} />
      </IconButton>

      <IconButton>
        <Badge
          badgeContent={0}
          color="primary"
        >
          <ShoppingBagOutlinedIcon sx={{ fontSize: 26 }}/>
        </Badge>
      </IconButton>

      <IconButton
        sx={{
          display: {
            xs: "none",
            md: "inline-flex",
          },
        }}
      >
        <PersonOutlineOutlinedIcon sx={{ fontSize: 26 }}/>
      </IconButton>
    </Box>
  );
}