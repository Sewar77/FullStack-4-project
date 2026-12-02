import {
  Button,
  Container,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useAuth } from "../../Hooks/useAuth";
export default function Login() {
  const { login } = useAuth();
  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });
  const handleSubmit = () => {
    login(userData);
  };
  return (
    <>
      <Container sx={{ my: "auto" }}>
        <Paper
          elevation={4}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            borderRadius: 4,
          }}
        >
          <Typography variant="h2">Welcome Back</Typography>
          <Divider sx={{ p: 2, m: 2 }}>Continue your journey</Divider>
          <TextField
            label="Email"
            type="email"
            required
            value={userData.email}
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
          />
          <TextField
            label="Password"
            type="password"
            required
            value={userData.password}
            onChange={(e) =>
              setUserData({ ...userData, password: e.target.value })
            }
          />
          <Button variant="contained" onClick={() => handleSubmit()}>
            Login
          </Button>
        </Paper>
      </Container>
    </>
  );
}
