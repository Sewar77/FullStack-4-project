import { Box, Typography } from "@mui/material";
import { useCategories } from "../../../../Hooks/useCategories";
import { use, useEffect, useState } from "react";
import DataTable from "../../AdminComponents/DataTable";
import Title from "../../AdminComponents/Title";
import AddButton from "../../AdminComponents/Buttons/AddButton";
import AddForm from "../../AdminComponents/Forms/AddForm";
import ConfirmDeleteModal from "../../AdminComponents/Modal/ConfirmDeleteModal";
export default function ManageCategories() {
  const { categories, getAllCategories } = useCategories();

  useEffect(() => {
    getAllCategories();
  }, []);
  console.log(categories);

  const [openAddForm, setOpenAddForm] = useState(false);
  const handlCick = () => {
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
            <AddForm
              data={categories}
              title={"Categories"}
              onClose={setOpenAddForm}
            />
          </Box>
        )}
        <DataTable title="Categories" data={categories} />
      </Box>
    </>
  );
}
// props drilling
