import { Typography } from "@mui/material";
import { useAuth } from "../../Hooks/useAuth";
import { useEffect } from "react";

export default function AdminDashboard() {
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
