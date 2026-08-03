"use client";

import { CssBaseline, ThemeProvider } from "@mui/material";
import theme from "./index";

type ThemeRegistryProps = {
  children: React.ReactNode;
};

export default function ThemeRegistry({
  children,
}: ThemeRegistryProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}