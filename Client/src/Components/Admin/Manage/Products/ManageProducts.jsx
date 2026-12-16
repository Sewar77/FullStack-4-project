import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import DataTable from "../../AdminComponents/DataTable";
import Title from "../../AdminComponents/Title";
import { useProducts } from "../../../../Hooks/useProducts";
import AddButton from "../../AdminComponents/Buttons/AddButton";
import AddForm from "../../AdminComponents/Forms/AddForm";
export default function ManageProducts() {
  const { products, getAllProducts, addProduct } = useProducts();
  useEffect(() => {
    getAllProducts();
  }, []);
  const [openAddForm, setOpenAddForm] = useState(false);
  const handlCick = () => {
    setOpenAddForm(!openAddForm);
  };

  return (
    <>
      <Box sx={{ my: 3 }}>
        <Title data={"Products"} />
        <Box
          sx={{
            textAlign: "right",
            m: 2,
            p: 2,
          }}
        >
          <AddButton data={"Products"} open={handlCick} isOpen={openAddForm} />
        </Box>
        {openAddForm && (
          <Box>
            <AddForm
              data={products}
              title={"Products"}
              onClose={setOpenAddForm}
            />
          </Box>
        )}
        <DataTable data={products} title={"Products"} />
      </Box>
    </>
  );
}
