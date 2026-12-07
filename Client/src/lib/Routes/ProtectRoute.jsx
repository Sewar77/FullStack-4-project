import { useEffect } from "react";
import { useAuth } from "../../Hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";
import { CircularProgress, Typography } from "@mui/material";

const ProtectRoute = ({ allowedRoles = [], children }) => {
  const { authMe, currentUser, loading } = useAuth();
  useEffect(() => {
    authMe();
  }, []);

  if (loading) {
    return <Typography variant="h4"> Waiting</Typography>;
  }
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(currentUser.role)) {
    return <Navigate to="/unautherized" replace />;
  }

  return children;
};

export default ProtectRoute;
