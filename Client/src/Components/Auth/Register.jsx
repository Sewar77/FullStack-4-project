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
export default function Register() {
  const { register } = useAuth();
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });
  const handleSubmit = () => {
    register(userData);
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
          <Typography variant="h2">Create Account</Typography>
          <Divider sx={{ p: 2, m: 2 }}>To Buy and Sell products</Divider>
          <TextField
            label="Name"
            required
            value={userData.name}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
          />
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
          <TextField
            label="Confirm Password"
            type="password"
            required
            value={userData.confirmPassword}
            onChange={(e) =>
              setUserData({ ...userData, confirmPassword: e.target.value })
            }
          />
          <FormControl fullWidth>
            <InputLabel>What Are You?</InputLabel>
            <Select
              label="Role"
              value={userData.role}
              onChange={(e) =>
                setUserData({ ...userData, role: e.target.value })
              }
            >
              <MenuItem value={"user"}>User</MenuItem>
              <MenuItem value={"trader"}>Trader</MenuItem>
            </Select>
          </FormControl>
          <Button variant="contained" onClick={() => handleSubmit()}>
            Create Account
          </Button>
        </Paper>
      </Container>
    </>
  );
}
