import {
  AppBar,
  Toolbar,
  Typography,
  Box,
} from "@mui/material";

import SecurityIcon from "@mui/icons-material/Security";
import ThemeToggle from "./ThemeToggle";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <AppBar
      position="sticky"
      elevation={4}
      sx={{
        background: "linear-gradient(90deg, #1565c0, #1976d2)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Left Side */}
        <Box
          display="flex"
          alignItems="center"
        >
          <SecurityIcon
            sx={{
              mr: 2,
              fontSize: 30,
            }}
          />

          <Typography
            variant="h6"
            fontWeight="bold"
          >
            Audit Log Dashboard
          </Typography>
        </Box>

        {/* Right Side */}
        <ThemeToggle
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;