import { useState } from "react";
import api from "../api/axiosConfig";
import { TextField, Button, Card, Typography } from "@mui/material";

export default function AddEmployee() {
  const [data, setData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    department: "",
    position: "",
    salary: "",
    date_of_joining: "",
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    try {
      const formData = new FormData();
      formData.append("first_name", data.first_name);
      formData.append("last_name", data.last_name);
      formData.append("email", data.email);
      formData.append("department", data.department);
      formData.append("position", data.position);
      formData.append("salary", data.salary.replace(/,/g, ""));
      formData.append("date_of_joining", data.date_of_joining);

      if (file) formData.append("profile_picture", file);

      await api.post("/api/v1/emp/employees", formData);

      alert("Employee created!");
    } catch (err) {
      console.error(err);
      alert("Error creating employee");
    }
  };

  return (
    <Card sx={{ padding: 3, width: 500, margin: "40px auto" }}>
      <Typography variant="h5" gutterBottom>
        Add Employee
      </Typography>

      <TextField
        label="First Name"
        name="first_name"
        fullWidth
        sx={{ mb: 2 }}
        onChange={handleChange}
      />

      <TextField
        label="Last Name"
        name="last_name"
        fullWidth
        sx={{ mb: 2 }}
        onChange={handleChange}
      />

      <TextField
        label="Email"
        name="email"
        fullWidth
        sx={{ mb: 2 }}
        onChange={handleChange}
      />

      <TextField
        label="Department"
        name="department"
        fullWidth
        sx={{ mb: 2 }}
        onChange={handleChange}
      />

      <TextField
        label="Position"
        name="position"
        fullWidth
        sx={{ mb: 2 }}
        onChange={handleChange}
      />

      <TextField
        label="Salary"
        name="salary"
        fullWidth
        sx={{ mb: 2 }}
        onChange={handleChange}
      />

      <TextField
        label="Date of Joining"
        type="date"
        name="date_of_joining"
        fullWidth
        sx={{ mb: 2 }}
        InputLabelProps={{ shrink: true }}
        onChange={handleChange}
      />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ marginBottom: 20 }}
      />

      <Button variant="contained" fullWidth onClick={submit}>
        SAVE
      </Button>
    </Card>
  );
}
