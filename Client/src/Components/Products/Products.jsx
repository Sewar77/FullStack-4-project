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
  const { products, loading } = useProducts();
  console.log(products);
  return (
    <>
      <Header />
      <Container>
        <Box>
          {loading && <LinearProgress />}
          {!loading && products.length === 0 && (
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
            {products.map((cat) => {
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
            {products.length !== 0 && (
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
