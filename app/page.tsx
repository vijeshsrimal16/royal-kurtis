import { Box, Button, Typography } from "@mui/material";

export default function HomePage() {
  return (
    <Box
      sx={{
        p: 5,
        bgcolor: "background.default",
        minHeight: "100vh",
      }}
    >
      <Typography variant="h1" gutterBottom>
        Royal Kurtis
      </Typography>

      <Typography variant="body1" sx={{ mb:4}}>
        Luxury fashion crafted for modern women.
      </Typography>

      <Button variant="contained" color="primary">
        Shop Now
      </Button>
    </Box>
  );
}