import { Box, List, ListItem, ListItemButton } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  return (
    <>
      <Box
        sx={{
          height: "100vh",
          fontSize: "25px",
          backgroundColor: "primary.light",
          position: "fixed",
        }}
      >
        <List sx={{ color: "background.default" }}>
          <ListItem>
            <ListItemButton>Home</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Manage Users</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton onClick={() => navigate("/admin/products")}>
              Manage Products
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton onClick={() => navigate("/admin/categories")}>
              Manage Categories
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Manage Messages</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Manage Requests</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Logout</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton onClick={() => navigate("/")}>
              View Website
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Profile</ListItemButton>
          </ListItem>
        </List>
      </Box>
    </>
  );
}
