import { Box, Typography } from "@mui/material";
import { useEffect } from "react";
import DataTable from "../../AdminComponents/DataTable";
import Title from "../../AdminComponents/Title";
import { useProducts } from "../../../../Hooks/useProducts";
export default function ManageProducts() {
  const { products, getAllProducts } = useProducts();
  useEffect(() => {
    getAllProducts();
  }, []);
  return (
    <>
      <Box sx={{ my: 3 }}>
        <Title data={"Products"} />
        <DataTable data={products} />
      </Box>
    </>
  );
}
