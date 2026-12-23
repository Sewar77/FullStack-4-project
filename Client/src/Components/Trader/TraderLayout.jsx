import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "../../Shared/Sidebar";
export default function TraderLayout() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" }, // Stack on mobile, side-by-side on desktop
        minHeight: "100vh",
        width: "100%",
      }}
    >
      {/* Sidebar Wrapper */}
      <Box
        sx={{
          width: { xs: "100%", md: 260 }, // Fixed width on desktop prevents squishing
          flexShrink: 0,
        }}
      >
        <Sidebar />
      </Box>

      {/* Main Content / Outlet Wrapper */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0, // CRITICAL: Allows TableContainer inside Outlet to scroll horizontally
          p: { xs: 2, md: 3 },
          overflowX: "hidden", // Prevents entire page from scrolling sideways
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
