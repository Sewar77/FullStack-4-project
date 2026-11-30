import {
  Box,
  CircularProgress,
  Container,
  Divider,
  List,
  ListItem,
  ListItemButton,
  Typography,
} from "@mui/material";
import { useCategories } from "../../Hooks/useCategories";
import Header from "../../Shared/Header";

export default function Categories() {
  const { categories, loading } = useCategories();
  const newCategories = categories.slice(0, 5);
  return (
    <>
      <Box>
        {loading && <CircularProgress />}
        {newCategories.length === 0 && (
          <Typography variant="h4">NO Categories Yet</Typography>
        )}
        <List
          sx={{
            display: "flex",
            flexDirection: "row",
            gap: 2,
            justifyContent: "center",
            // flexWrap: "wrap",
          }}
        >
          {newCategories.map((cat) => {
            return (
              <ListItem>
                <ListItemButton
                  sx={{
                    border: "1px solid black",
                    borderRadius: 3,
                    bgcolor: "WhiteSmoke",
                    height: "60px",
                    cursor: "pointer",
                  }}
                >
                  {cat.name}
                </ListItemButton>
              </ListItem>
            );
          })}
          {newCategories.length !== 0 && (
            <ListItem>
              <ListItemButton
                sx={{
                  border: "1px solid black",
                  borderRadius: 3,
                  bgcolor: "WhiteSmoke",
                  height: "60px",
                  cursor: "pointer",
                }}
              >
                More...
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Box>
      <Divider
        sx={{
          my: 2,
          bgcolor: "black",
        }}
      />
    </>
  );
}
