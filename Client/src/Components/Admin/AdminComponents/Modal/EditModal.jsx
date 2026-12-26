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
const formData = {
  Categories: ["name", "description", "status"],
  Products: [
    "name",
    "description",
    "price",
    "stock",
    "image_url",
    "category_id",
    "status",
  ],
  Users: ["role"],
};
export default function EditModal({
  data,
  title,
  open,
  handleClose,
  handleEdit,
}) {
  const dataHead = data.length > 0 ? Object.keys(data[0]) : [];
  const fields = formData[title] || [];
  console.log(fields);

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
  useEffect(() => {
    if (open && data) {
      const initData = {};
      fields.forEach((field) => {
        initData[field] = data[field] ?? "";
      }); // copy
      setNewData(initData);
    }
  }, [data, open, title]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    setNewData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    handleEdit(data.id, newData);
  };

  return (
    <>
      <Modal sx={{ my: 3, width: "75%" }} open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography variant="h3">Edit {title}</Typography>
          {fields.map((field) => {
            const isStatus = field === "status";
            const isRole = field === "role";
            return (
              <TextField
                key={field}
                select={isStatus || isRole}
                label={field}
                name={field}
                type={["price", "stock"].includes(field) ? "number" : "text"}
                value={newData[field] || ""}
                onChange={handleChange}
                fullWidth
              >
                {isStatus && [
                  <MenuItem key="Approved" value="approved">
                    Approved
                  </MenuItem>,
                  <MenuItem key="Rejected" value="rejected">
                    Rejected
                  </MenuItem>,
                  <MenuItem key="Pending" value="pending">
                    Pending
                  </MenuItem>,
                ]}
                {isRole && [
                  <MenuItem key="Admin" value="admin">
                    Admin
                  </MenuItem>,
                  <MenuItem key="User" value="user">
                    User
                  </MenuItem>,
                  <MenuItem key="Tarder" value="trader">
                    Trader
                  </MenuItem>,
                ]}
              </TextField>
            );
          })}

          <Button variant="contained" onClick={handleSubmit}>
            Edit {title}
          </Button>
          <Button variant="contained" onClick={handleClose}>
            Cancel
          </Button>
        </Box>
      </Modal>
    </>
  );
}
