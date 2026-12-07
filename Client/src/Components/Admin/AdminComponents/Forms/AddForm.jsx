import { Button, Paper, TextField } from "@mui/material";
import { Box, Container } from "@mui/system";
import { useState } from "react";
import { useCategories } from "../../../../Hooks/useCategories";
const formData = {
  Categories: ["name", "description"],
  Products: [
    "name",
    "description",
    "price",
    "stock",
    "image_url",
    "category_id",
  ],
  Users: [],
};
export default function AddForm({ data, title }) {
  const dataHead = data.length > 0 ? Object.keys(data[0]) : [];
  const dataBody = data.length > 0 ? Object.values(data) : [];
  const { addCategory } = useCategories();
  const fields = formData[title] || [];

  //state
  const [newData, setNewData] = useState({});
  const handleChange = (e) => {
    const { name, value } = e.target;

    setNewData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    addCategory(newData);
    setNewData({});
  };
  return (
    <>
      <Container sx={{ my: 3, width: "75%" }}>
        <Paper
          elevation={4}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          {fields.map((field) => {
            return (
              <TextField
                label={field}
                name={field}
                type={["price", "stock"].includes(field) ? "number" : "text"}
                value={formData[field]}
                onChange={handleChange}
              />
            );
          })}
          <Button variant="contained" onClick={handleSubmit}>
            Add {title}
          </Button>
        </Paper>
      </Container>
    </>
  );
}
