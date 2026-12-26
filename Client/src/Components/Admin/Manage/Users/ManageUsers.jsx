import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import DataTable from "../../AdminComponents/DataTable";
import Title from "../../AdminComponents/Title";
import AddButton from "../../AdminComponents/Buttons/AddButton";
import AddForm from "../../AdminComponents/Forms/AddForm";
import { useUsers } from "../../../../Hooks/useUsers";
export default function ManageUsers() {
  const { users, getAllUsers } = useUsers();
  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <>
      <Box sx={{ my: 3 }}>
        <Title data={"Users"} />
        {/* <Box
          sx={{
            textAlign: "right",
            m: 2,
            p: 2,
          }}
        >
          <AddButton data={"Products"} open={handlCick} isOpen={openAddForm} />
        </Box> */}

        <DataTable data={users} title={"Users"} />
      </Box>
    </>
  );
}
