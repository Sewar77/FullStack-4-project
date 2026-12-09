import {
  Box,
  CircularProgress,
  Container,
  Divider,
  List,
  ListItem,
  ListItemButton,
  Typography,
  LinearProgress,
} from "@mui/material";
import { useProducts } from "../../Hooks/useProducts";
import Header from "../../Shared/Header";

export default function Products() {
  const { approvedProducts, loading } = useProducts();
 
  return (
    <>
      <Header />
      <Container>
        <Box>
          {loading && <LinearProgress />}
          {!loading && approvedProducts.length === 0 && (
            <Typography variant="h4">NO Products Yet</Typography>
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
            {approvedProducts.map((cat) => {
              return (
                <ListItem key={cat.id}>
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
            {approvedProducts.length !== 0 && (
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
      </Container>
    </>
  );
}
