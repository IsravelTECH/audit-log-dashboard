import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
} from "@mui/material";

const LogCharts = ({ logs }) => {
  const severityData = [
    {
      name: "HIGH",
      value: logs.filter((log) => log.severity === "HIGH").length,
    },
    {
      name: "MEDIUM",
      value: logs.filter((log) => log.severity === "MEDIUM").length,
    },
    {
      name: "LOW",
      value: logs.filter((log) => log.severity === "LOW").length,
    },
  ];

  const statusData = [
    {
      name: "Resolved",
      value: logs.filter((log) => log.status === "Resolved").length,
    },
    {
      name: "Unresolved",
      value: logs.filter((log) => log.status === "Unresolved").length,
    },
  ];

  const severityColors = [
    "#d32f2f",
    "#f57c00",
    "#2e7d32",
  ];

  const statusColors = [
    "#2e7d32",
    "#ed6c02",
  ];

  return (
    <Grid container spacing={3} sx={{ mt: 1 }}>
      {/* Severity */}
      <Grid
  size={{
    xs: 12,
    md: 6,
  }}
>
        <Card
          elevation={4}
          sx={{
            borderRadius: 4,
            height: "100%",
            transition: "0.3s",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: 8,
            },
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              fontWeight="bold"
              mb={2}
            >
              Severity Distribution
            </Typography>

            <Box
              sx={{
                width: "100%",
                height: 360,
              }}
            >
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={severityData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    innerRadius={50}
                    paddingAngle={3}
                    label
                  >
                    {severityData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={severityColors[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Status */}
      <Grid
  size={{
    xs: 12,
    md: 6,
  }}
>
        <Card
          elevation={4}
          sx={{
            borderRadius: 4,
            height: "100%",
            transition: "0.3s",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: 8,
            },
          }}
        >
          <CardContent>
            <Typography
              variant="h6"
              fontWeight="bold"
              mb={2}
            >
              Status Distribution
            </Typography>

            <Box
              sx={{
                width: "100%",
                height: 360,
              }}
            >
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    innerRadius={50}
                    paddingAngle={3}
                    label
                  >
                    {statusData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={statusColors[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />
                  <Legend verticalAlign="bottom" />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default LogCharts;