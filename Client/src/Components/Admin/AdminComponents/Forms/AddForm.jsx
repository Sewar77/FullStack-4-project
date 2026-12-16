import { Button, MenuItem, Paper, TextField } from "@mui/material";
import { Container } from "@mui/system";
import { useEffect, useState } from "react";
import { useProducts } from "../../../../Hooks/useProducts";
import { useCategories } from "../../../../Hooks/useCategories";

const FIELD_CONFIGS = {
  Categories: [
    { name: "name", label: "Name", type: "text" },
    { name: "description", label: "Description", type: "text" },
  ],
  Products: [
    { name: "name", label: "Name", type: "text" },
    { name: "description", label: "Description", type: "text" },
    { name: "price", label: "Price", type: "number" },
    { name: "stock", label: "Stock", type: "number" },
    { name: "image_url", label: "Image URL", type: "text" },
    { name: "category_id", label: "Category", type: "select" },
  ],
  Users: [],
};
function formatValue(type, rawValue, checked) {
  if (type === "number") {
    return rawValue === "" ? "" : Number(rawValue);
  }
  if (type === "checkbox") {
    return checked;
  }
  return rawValue;
}
export default function AddForm({ title, onClose }) {
  const { categories, addCategory, getAllCategories } = useCategories();
  useEffect(() => {
    getAllCategories();
  }, []);
  const { addProduct } = useProducts();
  const [newData, setNewData] = useState({});

  const fields = (FIELD_CONFIGS[title] || []).map((field) => {
    if (field.name === "category_id") {
      return {
        ...field,
        options: categories.map((cat) => ({
          value: cat.id ?? cat._id,
          label: cat.name,
        })),
      };
    }
    return field;
  });

  const handleChange = (field) => (e) => {
    const { name, value, checked } = e.target;
    const formatted = formatValue(field.type, value, checked);

    setNewData((prev) => ({
      ...prev,
      [name]: formatted,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    switch (title) {
      case "Categories":
        addCategory(newData);
        break;
      case "Products":
        addProduct(newData);
        break;
      default:
        break;
    }

    setNewData({});
    onClose(false);
  };

  return (
    <Container
      maxWidth="sm"
      sx={{ my: { xs: 2, sm: 4 }, px: { xs: 2, sm: 3 } }}
    >
      <Paper
        component="form"
        onSubmit={handleSubmit}
        elevation={4}
        sx={{
          p: { xs: 2.5, sm: 4 },
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {fields.map((field) => (
          <TextField
            key={field.name}
            fullWidth
            name={field.name}
            label={field.label}
            type={field.type === "select" ? undefined : field.type}
            select={field.type === "select"}
            value={newData[field.name] ?? ""}
            onChange={handleChange(field)}
          >
            {field.type === "select" &&
              (field.options || []).map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
          </TextField>
        ))}

        <Button
          type="submit"
          variant="contained"
          size="large"
          sx={{
            mt: 1,
            width: { xs: "100%", sm: "auto" },
            alignSelf: { sm: "flex-end" },
          }}
        >
          Add {title}
        </Button>
      </Paper>
    </Container>
  );
}
