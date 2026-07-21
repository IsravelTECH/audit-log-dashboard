import { useRef } from "react";
import { Button } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import API from "../api/api";

const UploadLogs = ({ onUploadSuccess, showMessage }) => {
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      const text = await file.text();
      const logs = JSON.parse(text);

      const res = await API.post("/logs/upload", logs);

      showMessage({
        open: true,
        severity: "success",
        message: res.data.message,
      });

      onUploadSuccess?.();
    } catch (err) {
      console.error(err);

      showMessage({
        open: true,
        severity: "error",
        message:
          err.response?.data?.message || "Upload failed",
      });
    }

    e.target.value = "";
  };

  return (
    <>
      <input
        type="file"
        hidden
        accept=".json"
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <Button
        variant="contained"
        startIcon={<UploadFileIcon />}
        onClick={handleButtonClick}
        sx={{
          minWidth: 170,
          height: 48,
          borderRadius: 3,
          textTransform: "none",
          fontWeight: 600,
          fontSize: 15,
          boxShadow: 3,
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow: 6,
          },
        }}
      >
        Upload Logs
      </Button>
    </>
  );
};

export default UploadLogs;