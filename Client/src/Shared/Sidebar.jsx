import { Box, List, ListItem, ListItemButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";
import { useEffect } from "react";

export default function Sidebar() {
  const navigate = useNavigate();
  const { currentUser, authMe, logout } = useAuth();
  useEffect(() => {
    authMe();
  }, []);
  console.log(currentUser);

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
          {currentUser.role === "admin" && (
            <ListItem>
              <ListItemButton onClick={() => navigate(`/admin/users`)}>
                Manage Users
              </ListItemButton>
            </ListItem>
          )}
          <ListItem>
            <ListItemButton
              onClick={() => navigate(`/${currentUser.role}/products`)}
            >
              Manage Products
            </ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton
              onClick={() => navigate(`/${currentUser.role}/categories`)}
            >
              Manage Categories
            </ListItemButton>
          </ListItem>
          {currentUser.role === "admin" && (
            <>
              <ListItem>
                <ListItemButton>Manage Messages</ListItemButton>
              </ListItem>
              <ListItem>
                <ListItemButton onClick={() => navigate("/admin/requests")}>
                  Manage Requests
                </ListItemButton>
              </ListItem>
            </>
          )}
          <ListItem>
            <ListItemButton onClick={() => logout()}>Logout</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Profile</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton onClick={() => navigate("/")}>
              View Website
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </>
  );
}
