import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { ANNOUNCEMENT_TEXT } from "./constants";

export default function AnnouncementBar() {
  return (
    <Box
      sx={{
        bgcolor: "primary.main",
        color: "white",
        py: 1,
      }}
    >
      <Typography
        variant="body2"
        align="center"
        sx={{
          fontWeight: 500,
          letterSpacing: 0.4,
        }}
      >
        {ANNOUNCEMENT_TEXT}
      </Typography>
    </Box>
  );
}