import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "../../Shared/Sidebar";
export default function AdminLayout() {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Sidebar />
        </Box>
        <Box sx={{ flex: 4 }}>
          <Outlet />
        </Box>
      </Box>
    </>
  );
}
