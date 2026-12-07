import { Box, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
export default function AddButton({ data, open, isOpen }) {
  return (
    <>
      <Button onClick={open} variant="contained" sx={{ p: 2 }}>
        {isOpen ? (
          "Cancel"
        ) : (
          <Box sx={{ alignItems: "center", alignContent: "center" }}>
            <AddIcon />
            Add {data}
          </Box>
        )}
      </Button>
    </>
  );
}
