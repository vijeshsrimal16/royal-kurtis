"use client";

import Link from "next/link";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { NAV_LINKS } from "./constants";

export default function Navigation() {
  return (
    <Stack
      direction="row"
      spacing={3}
      sx={{
        display: {
          xs: "none",
          md: "flex",
        },
      }}
    >
      {NAV_LINKS.map((item) => (
        <Button
          key={item.label}
          component={Link}
          href={item.href}
          color="inherit"
          sx={{
            fontWeight: 500,
            px: 2,
            borderRadius: 2,

            "&:hover": {
              bgcolor: "rgba(122,31,61,0.06)",
            },
          }}
        >
          {item.label}
        </Button>
      ))}
    </Stack>
  );
}