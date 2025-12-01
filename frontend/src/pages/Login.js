import { useState } from "react";
import api from "../api/axiosConfig";
import { Button, TextField, Card, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");

  const submit = async () => {
    try {
      const res = await api.post("/api/v1/user/login", form);

      // SAFE response check
      if (!res || !res.data) {
        setMsg("Unexpected server response");
        return;
      }

      // Save JWT token
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      } else {
        setMsg("Login failed — missing token");
        return;
      }

      nav("/employees"); // redirect to list page
    } catch (err) {
      console.error(err);

      if (err.response?.data?.message) {
        setMsg(err.response.data.message);
      } else {
        setMsg("Login failed");
      }
    }
  };

  return (
    <Card sx={{ padding: 3, width: 400, margin: "40px auto" }}>
      <Typography variant="h5" gutterBottom>Login</Typography>

      {msg && <p style={{ color: "red" }}>{msg}</p>}

      <TextField fullWidth label="Email" sx={{ mb: 2 }}
        onChange={(e) => setForm({ ...form, email: e.target.value })} />

      <TextField fullWidth type="password" label="Password" sx={{ mb: 2 }}
        onChange={(e) => setForm({ ...form, password: e.target.value })} />

      <Button variant="contained" fullWidth onClick={submit}>Login</Button>
      

<Typography sx={{ mt: 2, textAlign: "center" }}>
  Don't have an account?{" "}
  <span
    style={{ color: "blue", cursor: "pointer" }}
    onClick={() => nav("/signup")}
  >
    Create one
  </span>
</Typography>

    </Card>
  );
}
