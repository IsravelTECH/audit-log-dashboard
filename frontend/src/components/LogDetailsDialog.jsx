import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Divider,
} from "@mui/material";

const LogDetailsDialog = ({ open, onClose, log }) => {
  if (!log) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Audit Log Details</DialogTitle>

      <DialogContent dividers>

        <Typography><b>Actor:</b> {log.actor}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography><b>Role:</b> {log.role}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography><b>Action:</b> {log.action}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography><b>Resource:</b> {log.resource}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography><b>Resource Type:</b> {log.resourceType}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography><b>IP Address:</b> {log.ipAddress}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography><b>Region:</b> {log.region}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography><b>Severity:</b> {log.severity}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography><b>Status:</b> {log.status}</Typography>
        <Divider sx={{ my: 1 }} />

        <Typography>
          <b>Timestamp:</b>{" "}
          {new Date(log.timestamp).toLocaleString()}
        </Typography>

      </DialogContent>

      <DialogActions>
        <Button variant="contained" onClick={onClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LogDetailsDialog;