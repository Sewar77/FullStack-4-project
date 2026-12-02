import { Box, List, ListItem, ListItemButton } from "@mui/material";

export default function Sidebar() {
  return (
    <>
      <Box
        sx={{
          width: "300px",
          bgcolor: "whitesmoke",
          height: "100vh",
          fontSize: "25px",
        }}
      >
        <List>
          <ListItem>
            <ListItemButton>Home</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Manage Users</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Manage Products</ListItemButton>
          </ListItem>
          <ListItem>
            <ListItemButton>Manage Categories</ListItemButton>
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
            <ListItemButton>Profile</ListItemButton>
          </ListItem>
        </List>
      </Box>
    </>
  );
}
