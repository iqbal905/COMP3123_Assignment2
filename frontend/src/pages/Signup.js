import { useState } from "react";
import api from "../api/axiosConfig";
import { Button, TextField, Card, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();
  const [data, setData] = useState({ username: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  const submit = async () => {
    try {
      await api.post("/api/v1/user/signup", data);
      nav("/login");
    } catch (err) {
      setMsg("Error: " + err.response.data.message);
    }
  };

  return (
    <Card sx={{ padding: 3, width: 400, margin: "40px auto" }}>
      <Typography variant="h5" gutterBottom>Signup</Typography>

      {msg && <p style={{ color: "red" }}>{msg}</p>}

      <TextField fullWidth label="Username" sx={{ mb: 2 }}
        onChange={(e) => setData({ ...data, username: e.target.value })} />

      <TextField fullWidth label="Email" sx={{ mb: 2 }}
        onChange={(e) => setData({ ...data, email: e.target.value })} />

      <TextField fullWidth type="password" label="Password" sx={{ mb: 2 }}
        onChange={(e) => setData({ ...data, password: e.target.value })} />

      <Button variant="contained" fullWidth onClick={submit}>Signup</Button>
    </Card>
  );
}
