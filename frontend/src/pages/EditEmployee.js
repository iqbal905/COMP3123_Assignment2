import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import { Button, TextField, Card, Typography } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function EditEmployee() {
  const nav = useNavigate();
  const { id } = useParams(); // employee ID from URL
  const [form, setForm] = useState({});
  const [file, setFile] = useState(null);

  // Load existing employee data
  const loadEmployee = async () => {
    try {
      const res = await api.get(`/api/v1/emp/employees/${id}`);
      setForm(res.data);
    } catch (err) {
      console.error("Failed to load employee", err);
    }
  };

  useEffect(() => {
    loadEmployee();
  }, [id]);

  // Submit updated data
  const submit = async () => {
    try {
      const fd = new FormData();
      Object.keys(form).forEach((key) => {
        // ignore MongoDB internal fields
        if (key !== "_id" && key !== "created_at" && key !== "updated_at" && key !== "profile_picture") {
          fd.append(key, form[key]);
        }
      });

      if (file) fd.append("profile_picture", file);

      await api.put(`/api/v1/emp/employees/${id}`, fd);
      nav("/employees");
    } catch (err) {
      console.error("Update failed", err);
    }
  };

  return (
    <>
      <Navbar />

      <Card sx={{ padding: 3, width: 600, margin: "20px auto" }}>
        <Typography variant="h5">Edit Employee</Typography>

        <TextField
          label="First Name"
          fullWidth
          sx={{ mt: 2 }}
          value={form.first_name || ""}
          onChange={(e) => setForm({ ...form, first_name: e.target.value })}
        />

        <TextField
          label="Last Name"
          fullWidth
          sx={{ mt: 2 }}
          value={form.last_name || ""}
          onChange={(e) => setForm({ ...form, last_name: e.target.value })}
        />

        <TextField
          label="Email"
          fullWidth
          sx={{ mt: 2 }}
          value={form.email || ""}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <TextField
          label="Department"
          fullWidth
          sx={{ mt: 2 }}
          value={form.department || ""}
          onChange={(e) => setForm({ ...form, department: e.target.value })}
        />

        <TextField
          label="Position"
          fullWidth
          sx={{ mt: 2 }}
          value={form.position || ""}
          onChange={(e) => setForm({ ...form, position: e.target.value })}
        />

        <TextField
          label="Salary"
          fullWidth
          sx={{ mt: 2 }}
          value={form.salary || ""}
          onChange={(e) => setForm({ ...form, salary: e.target.value })}
        />

        <TextField
          type="date"
          fullWidth
          sx={{ mt: 2 }}
          value={form.date_of_joining ? form.date_of_joining.substring(0, 10) : ""}
          onChange={(e) => setForm({ ...form, date_of_joining: e.target.value })}
        />

        {/* Show current profile picture */}
        {form.profile_picture && (
          <div style={{ marginTop: 20 }}>
            <Typography>Current Picture:</Typography>
            <img
              src={`http://localhost:5000/${form.profile_picture}`}
              width="80"
              alt=""
              style={{ marginTop: 10, borderRadius: 6 }}
            />
          </div>
        )}

        {/* Upload new picture */}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ marginTop: 20 }}
        />

        <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={submit}>
          Update Employee
        </Button>
      </Card>
    </>
  );
}
