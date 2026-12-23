import { useEffect } from "react";
import { useRequests } from "../../../../Hooks/useRequests";
import { Box } from "@mui/material";
import Title from "../../AdminComponents/Title";
import AddButton from "../../AdminComponents/Buttons/AddButton";
import DataTable from "../../AdminComponents/DataTable";

export default function ManageRequests() {
  const { requests, loading, error, getRequests } = useRequests();
  useEffect(() => {
    getRequests();
  }, []);
  // pending requests
  return (
    <>
      <Box sx={{ my: 3 }}>
        <Title data={"Requests"} />

        <DataTable data={requests} title={"Requests"} />
      </Box>
    </>
  );
}
