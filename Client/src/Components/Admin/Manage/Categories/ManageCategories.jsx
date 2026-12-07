import { Box, Typography } from "@mui/material";
import { useCategories } from "../../../../Hooks/useCategories";
import { useEffect, useState } from "react";
import DataTable from "../../AdminComponents/DataTable";
import Title from "../../AdminComponents/Title";
import AddButton from "../../AdminComponents/Buttons/AddButton";
import AddForm from "../../AdminComponents/Forms/AddForm";
export default function ManageCategories() {
  const { categories, getAllCategories } = useCategories();
  console.log(categories);
  useEffect(() => {
    getAllCategories();
  }, []);

  const [openAddForm, setOpenAddForm] = useState(false);
  const handlCick = () => {
    console.log(3);

    setOpenAddForm(!openAddForm);
  };
  return (
    <>
      <Box sx={{ my: 3 }}>
        <Title data={"Categories"} />
        <Box
          sx={{
            textAlign: "right",
            m: 2,
            p: 2,
          }}
        >
          <AddButton
            data={"Categories"}
            open={handlCick}
            isOpen={openAddForm}
          />
        </Box>
        {openAddForm && (
          <Box>
            <AddForm data={categories} title={"Categories"} />
          </Box>
        )}
        <DataTable data={categories} />
      </Box>
    </>
  );
}
