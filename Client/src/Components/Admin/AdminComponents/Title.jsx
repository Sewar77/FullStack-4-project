import { Typography } from "@mui/material";

export default function Title({ data }) {
  return (
    <>
      <Typography variant="h2">Manage {data}</Typography>
      <Typography variant="body2" sx={{ my: 2 }}>
        Here where you can Manege {data}
      </Typography>
    </>
  );
}
