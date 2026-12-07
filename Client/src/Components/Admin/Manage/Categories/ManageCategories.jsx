import { Box, Typography } from "@mui/material";
import { useCategories } from "../../../../Hooks/useCategories";
import { useEffect } from "react";
import DataTable from "../../AdminComponents/DataTable";
import Title from "../../AdminComponents/Title";
export default function ManageCategories() {
  const { categories, getAllCategories } = useCategories();
  useEffect(() => {
    getAllCategories();
  }, []);
  return (
    <>
      <Box sx={{ my: 3 }}>
        <Title data={"Categories"} />
        <DataTable data={categories} />
      </Box>
    </>
  );
}
