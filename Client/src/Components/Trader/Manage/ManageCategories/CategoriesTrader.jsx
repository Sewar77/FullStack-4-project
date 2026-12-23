import { Box, Typography } from "@mui/material";
import { useCategories } from "../../../../Hooks/useCategories";
import { use, useEffect, useState } from "react";

import { useTrader } from "../../../../Hooks/useTrader";
import AddForm from "../../../Admin/AdminComponents/Forms/AddForm";
import DataTable from "../../../Admin/AdminComponents/DataTable";
import AddButton from "../../../Admin/AdminComponents/Buttons/AddButton";
import Title from "../../../Admin/AdminComponents/Title";
export default function CategoriesTrader() {
  const { traderCategories, getAllTraderCategories, loading } = useTrader();
  useEffect(() => {
    getAllTraderCategories();
  }, []);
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
              data={traderCategories}
              title={"Categories"}
              onClose={setOpenAddForm}
            />
          </Box>
        )}
        <DataTable title="Categories" data={traderCategories} />
      </Box>
    </>
  );
}
// props drilling
