"use client";

import SearchIcon from "@mui/icons-material/Search";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";

export default function SearchBar() {
  return (
    <Paper
      elevation={0}
      sx={{
        display: {
          xs: "none",
          md: "flex",
        },
        alignItems: "center",
        px: 2,
        py: 1,
        borderRadius: 10,
        border: "1px solid",
        borderColor: "divider",
        width: 300,
      }}
    >
      <SearchIcon
        sx={{
          color: "text.secondary",
          mr: 1,
        }}
      />

      <InputBase
        placeholder="Search products..."
        fullWidth
      />
    </Paper>
  );
}