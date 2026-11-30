import { Container, Typography } from "@mui/material";
import Header from "../Shared/Header";
import Categories from "../Components/Categories/Categories";
export default function Home() {
  return (
    <>
      <Header />
      <Container sx={{ my: 3 }}>
        <Typography variant="h2">Welcome Store</Typography>
        <Categories />
      </Container>
    </>
  );
}
