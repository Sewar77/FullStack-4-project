import { Typography } from "@mui/material";
import { useAuth } from "../../Hooks/useAuth";
import { useEffect } from "react";

export default function TarderDashboard() {
  const { authMe, currentUser, loading } = useAuth();
  useEffect(() => {
    authMe();
  }, []);
  return (
    <>
      <Typography>hello {currentUser.name}</Typography>
    </>
  );
}
