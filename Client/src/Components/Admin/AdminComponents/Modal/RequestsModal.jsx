import {
  Button,
  MenuItem,
  Modal,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { Box, Container } from "@mui/system";
import { useEffect, useState } from "react";

export default function RequestsModal({
  data,
  title,
  open,
  handleClose,
  handleEdit,
}) {
  const style = {
    position: "absolute",
    top: "50%",
    left: "70%",
    transform: "translate(-50%, -50%)",
    width: 500,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
    display: "flex",
    flexDirection: "column",
    gap: 2,
  };

  const [newData, setNewData] = useState({});
  const handleSubmit = (e) => {
    e.preventDefault();
    handleEdit(data.id, newData);
  };
  switch (true) {
    case data.requestType === "categories":
      return (
        <>
          <Modal sx={{ my: 3, width: "75%" }} open={open} onClose={handleClose}>
            <Box sx={style}>
              <Typography variant="h3">View {title}</Typography>
              <Typography>{data.requestType} </Typography>
              <Typography>{data.name} </Typography>
              <Typography>{data.description} </Typography>
              <Typography>{data.created_at} </Typography>
              <Typography>{data.updated_at} </Typography>
              <Button
                variant="contained"
                color="warning"
                onClick={(e) => (handleSubmit(e), setNewData("rejected"))}
              >
                Reject
              </Button>
              <Button
                variant="contained"
                color="success"
                onClick={(e) => (handleSubmit(e), setNewData("approved"))}
              >
                Approve
              </Button>
              <Button variant="contained" color="error" onClick={handleClose}>
                Cancel (pending)
              </Button>
            </Box>
          </Modal>
        </>
      );
    case data.requestType === "products":
      return (
        <>
          <Modal sx={{ my: 3, width: "75%" }} open={open} onClose={handleClose}>
            <Box sx={style}>
              <Typography variant="h3">View {title}</Typography>
              <Typography>{data.requestType} </Typography>
              <Typography>{data.name} </Typography>
              <Typography>{data.description} </Typography>
              <Typography>{data.created_at} </Typography>
              <Typography>{data.updated_at} </Typography>
              <Button
                variant="contained"
                color="warning"
                onClick={(e) => (handleSubmit(e), setNewData("rejected"))}
              >
                Reject
              </Button>
              <Button
                variant="contained"
                color="success"
                onClick={(e) => (handleSubmit(e), setNewData("approved"))}
              >
                Approve
              </Button>
              <Button variant="contained" color="error" onClick={handleClose}>
                Cancel (pending)
              </Button>
            </Box>
          </Modal>
        </>
      );
    case data.requestType === "users":
      return (
        <>
          <Modal sx={{ my: 3, width: "75%" }} open={open} onClose={handleClose}>
            <Box sx={style}>
              <Typography variant="h3">View {title}</Typography>
              <Typography>{data.requestType} </Typography>
              <Typography>{data.name} </Typography>
              <Typography>{data.email} </Typography>
              <Typography>{data.role} </Typography>
              <Typography>{data.created_at} </Typography>
              <Typography>{data.updated_at} </Typography>
              <Button
                variant="contained"
                color="warning"
                onClick={(e) => (handleSubmit(e), setNewData("rejected"))}
              >
                Reject
              </Button>
              <Button
                variant="contained"
                color="success"
                onClick={(e) => (handleSubmit(e), setNewData("approved"))}
              >
                Approve
              </Button>
              <Button variant="contained" color="error" onClick={handleClose}>
                Cancel (pending)
              </Button>
            </Box>
          </Modal>
        </>
      );
  }
}
