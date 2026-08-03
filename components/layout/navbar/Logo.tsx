import Link from "next/link";
import Typography from "@mui/material/Typography";

export default function Logo() {
  return (
    <Link
      href="/"
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontFamily: "var(--font-playfair)",
          fontWeight: 700,
          color: "primary.main",
          letterSpacing: 1,
          cursor: "pointer",
          userSelect: "none",
        }}
      >
        RANI
      </Typography>
    </Link>
  );
}