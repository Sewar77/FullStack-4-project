import {
  Box,
  CircularProgress,
  Container,
  List,
  ListItem,
  ListItemButton,
  Typography,
} from "@mui/material";
import { useCategories } from "../../Hooks/useCategories";
import Header from "../../Shared/Header";
import { useLocation, useNavigate } from "react-router-dom";

export default function Categories() {
  const { approvedCategories = [], loading } = useCategories();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const isHome = pathname === "/";
  const displayedCategories = isHome
    ? approvedCategories.slice(0, 5)
    : approvedCategories;

  return (
    <>
      {!isHome && <Header />}

      <Box sx={{ py: 12, bgcolor: "background.paper" }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 10 }}>
            <Typography
              variant="h4"
              fontWeight={800}
              sx={{ color: "text.primary", mb: 2 }}
            >
              Shop by Category
            </Typography>

            <Typography color="text.secondary">
              Explore our collections and find what you love.
            </Typography>
          </Box>

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
              <CircularProgress />
            </Box>
          ) : displayedCategories.length === 0 ? (
            <Typography textAlign="center" color="text.secondary">
              No Categories Yet
            </Typography>
          ) : (
            <List
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(1, 1fr)",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                },
                gap: 6,
                p: 0,
              }}
            >
              {displayedCategories.map((cat) => (
                <ListItem key={cat.id} disablePadding>
                  <ListItemButton
                    onClick={() => navigate(`/category/${cat.name}/products`)}
                    sx={{
                      p: 6,
                      minHeight: 150,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider", // Adapts to light/dark automatically
                      borderRadius: 3, // Uses your theme's shape.borderRadius (8px * 3 = 24px)
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      gap: 4,
                      boxShadow: 1, // Uses theme shadow scale
                      transition: "all 0.3s ease",

                      "&:hover": {
                        bgcolor: "action.hover", // Native MUI subtle hover tint for both modes
                        borderColor: "primary.main",
                        transform: "translateY(-5px)",
                        boxShadow: 4,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 55,
                        height: 55,
                        borderRadius: "50%",
                        // Uses your primary color at 12% opacity so it looks great in dark mode too
                        bgcolor:
                          "rgba(var(--mui-palette-primary-mainChannel) / 0.12)",
                        color: "primary.main",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 24,
                        fontWeight: 800,
                      }}
                    >
                      {cat.name.charAt(0).toUpperCase()}
                    </Box>

                    <Typography
                      variant="h6"
                      fontWeight={700}
                      textAlign="center"
                      color="text.primary"
                    >
                      {cat.name}
                    </Typography>
                  </ListItemButton>
                </ListItem>
              ))}

              {isHome && approvedCategories.length > 5 && (
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() => navigate("/categories")}
                    sx={{
                      minHeight: 150,
                      borderRadius: 3,
                      bgcolor: "primary.main",
                      color: "primary.contrastText", // Ensures readable text in both modes
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      gap: 2,
                      transition: "all 0.3s ease",

                      "&:hover": {
                        bgcolor: "primary.dark",
                        transform: "translateY(-5px)",
                      },
                    }}
                  >
                    <Typography variant="h4">→</Typography>
                    <Typography variant="h6" fontWeight={700}>
                      View All Categories
                    </Typography>
                  </ListItemButton>
                </ListItem>
              )}
            </List>
          )}
        </Container>
      </Box>
    </>
  );
}
