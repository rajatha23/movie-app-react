import React, { useState, useEffect } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

export default function AppThemeProvider({ children }) {
  const savedMode = localStorage.getItem("mode") || "light";
  const [mode, setMode] = useState(savedMode);

  const theme = createTheme({
    palette: {
      mode,
    },
  });

  const toggleMode = () => {
    const next = mode === "light" ? "dark" : "light";
    setMode(next);
    localStorage.setItem("mode", next);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {React.cloneElement(children, { toggleMode })}
    </ThemeProvider>
  );
}
