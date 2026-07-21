import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Paper,
  Box,
  CircularProgress,
  Alert,
  AlertTitle,
  Snackbar,
  Pagination,
  MenuItem,
  TextField,
} from "@mui/material";

import Navbar from "../components/Navbar";
import UploadLogs from "../components/UploadLogs";
import LogTable from "../components/LogTable";
import StatsCards from "../components/StatsCards";
import FilterBar from "../components/FilterBar";
import LogCharts from "../components/LogCharts";
import ThemeToggle from "../components/ThemeToggle";

import API from "../api/api";

const Dashboard = ({ darkMode, setDarkMode }) => {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [searchText, setSearchText] = useState("");
  const [severity, setSeverity] = useState("");
  const [status, setStatus] = useState("");
  const [snackbar, setSnackbar] = useState({
  open: false,
  severity: "success",
  message: "",
});
  // Pagination
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const handleCloseSnackbar = () => {
  setSnackbar((prev) => ({
    ...prev,
    open: false,
  }));
};
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLogs();
  }, [page, limit, search, severity, status]);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await API.get("/logs", {
        params: {
          page,
          limit,
          search,
          severity,
          status,
          sort: "timestamp",
          order: "desc",
        },
      });

      setLogs(res.data.logs || []);
      setTotalPages(res.data.pagination?.totalPages || 1);
    } catch (err) {
      console.error(err);
      setError("Unable to load audit logs");
    } finally {
      setLoading(false);
    }
  };

  // Search Button
  const handleSearch = () => {
    setPage(1);
    setSearch(searchText);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: darkMode ? "#121212" : "#f5f7fb",
        color: darkMode ? "white" : "black",
        py: 4,
      }}
    >
      <Navbar
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

      <Container
  maxWidth={false}
  sx={{
    mt: 4,
    px: 4,
  }}
>
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: darkMode ? "#1e1e1e" : "white",
            color: darkMode ? "white" : "black",
          }}
        >
          <Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap",
    gap: 3,
  }}
>
  <Box sx={{ flex: 1 }}>
    <Typography variant="h4" fontWeight="bold">
      Security Audit Log Monitoring
    </Typography>

    <Typography
      sx={{
        mt: 1,
        color: darkMode ? "#bbb" : "#666",
      }}
    >
      Monitor, search and investigate system audit logs.
    </Typography>
  </Box>

  <Box
    sx={{
      display: "flex",
      justifyContent: "flex-end",
      alignItems: "flex-start",
      minWidth: 180,
    }}
  >
    <UploadLogs
  onUploadSuccess={fetchLogs}
  showMessage={setSnackbar}
/>
  </Box>
</Box>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mt: 3 }}>
            {error}
          </Alert>
        )}

        <StatsCards logs={logs} />

        <LogCharts logs={logs} />

        <FilterBar
          searchText={searchText}
          setSearchText={setSearchText}
          handleSearch={handleSearch}
          severity={severity}
          setSeverity={(value) => {
            setPage(1);
            setSeverity(value);
          }}
          status={status}
          setStatus={(value) => {
            setPage(1);
            setStatus(value);
          }}
        />

        {logs.length === 0 ? (
          <Alert severity="info" sx={{ mt: 3 }}>
            No audit logs found
          </Alert>
        ) : (
          <>
            <LogTable
              logs={logs}
              search={search}
              severity={severity}
              status={status}
            />

            <Box
  sx={{
    mt: 3,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 2,
  }}
>
 
  <Box display="flex" alignItems="center" gap={2}>
    <Typography variant="body2">
      Rows per page
    </Typography>

    <TextField
      select
      size="small"
      value={limit}
      onChange={(e) => {
        setLimit(Number(e.target.value));
        setPage(1);
      }}
      sx={{ width: 90 }}
    >
      <MenuItem value={5}>5</MenuItem>
      <MenuItem value={10}>10</MenuItem>
      <MenuItem value={20}>20</MenuItem>
      <MenuItem value={25}>25</MenuItem>
    </TextField>
  </Box>

  <Pagination
    count={totalPages}
    page={page}
    onChange={(e, value) => setPage(value)}
    color="primary"
  />
</Box>
          </>
        )}
      </Container>
         <Snackbar
  open={snackbar.open}
  autoHideDuration={4000}
  onClose={handleCloseSnackbar}
  anchorOrigin={{
    vertical: "top",
    horizontal: "right",
  }}
>
  <Alert
    severity={snackbar.severity}
    variant="filled"
    elevation={8}
    onClose={handleCloseSnackbar}
    sx={{
      width: 420,
      borderRadius: 3,
      boxShadow: "0 12px 30px rgba(0,0,0,.25)",
      "& .MuiAlert-icon": {
        fontSize: 28,
      },
    }}
  >
    <AlertTitle sx={{ fontWeight: "bold" }}>
      {snackbar.severity === "success"
        ? "Upload Successful"
        : "Upload Failed"}
    </AlertTitle>

    {snackbar.message}
  </Alert>
</Snackbar>

    </Box>
  );
};

export default Dashboard;