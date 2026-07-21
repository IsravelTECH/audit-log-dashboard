import { Grid, Paper, Typography, Box } from "@mui/material";

import SecurityIcon from "@mui/icons-material/Security";
import WarningIcon from "@mui/icons-material/Warning";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";

const StatsCards = ({ logs }) => {
  const total = logs.length;

  const high = logs.filter(
    (log) => log.severity === "HIGH"
  ).length;

  const resolved = logs.filter(
    (log) => log.status === "Resolved"
  ).length;

  const unresolved = logs.filter(
    (log) => log.status === "Unresolved"
  ).length;

  const cards = [
    {
      title: "Total Logs",
      value: total,
      color: "#1976d2",
      bg: "#E3F2FD",
      icon: <SecurityIcon color="primary" />,
    },
    {
      title: "High Severity",
      value: high,
      color: "#d32f2f",
      bg: "#FFEBEE",
      icon: <WarningIcon sx={{ color: "#d32f2f" }} />,
    },
    {
      title: "Resolved",
      value: resolved,
      color: "#2e7d32",
      bg: "#E8F5E9",
      icon: <CheckCircleIcon sx={{ color: "#2e7d32" }} />,
    },
    {
      title: "Open",
      value: unresolved,
      color: "#ed6c02",
      bg: "#FFF3E0",
      icon: <ErrorIcon sx={{ color: "#ed6c02" }} />,
    },
  ];

  return (
    <Grid container spacing={3} sx={{ mt: 2 }}>
      {cards.map((card) => (
        <Grid
  size={{
    xs: 12,
    sm: 6,
    md: 3,
  }}
>
          <Paper
            elevation={4}
            sx={{
              width: "100%",
              height: 170,
              borderRadius: 4,
              p: 3,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              transition: ".3s",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: 8,
              },
            }}
          >
            <Box
              sx={{
                width: 55,
                height: 55,
                borderRadius: "50%",
                background: card.bg,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {card.icon}
            </Box>

            <Typography sx={{ mt: 2 }}>
              {card.title}
            </Typography>

            <Typography
              variant="h3"
              fontWeight="bold"
              color={card.color}
            >
              {card.value}
            </Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};

export default StatsCards;