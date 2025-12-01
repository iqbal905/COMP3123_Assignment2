import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import Navbar from "../components/Navbar";
import {
  Button, TextField, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Paper
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function EmployeeList() {
  const nav = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [filters, setFilters] = useState({ department: "", position: "" });

  const load = async () => {
    const res = await api.get("/api/v1/emp/employees");
    setEmployees(res.data);
  };

  const search = async () => {
    const query = [];
    if (filters.department) query.push(`department=${filters.department}`);
    if (filters.position) query.push(`position=${filters.position}`);

    const res = await api.get(`/api/v1/emp/employees/search?${query.join("&")}`);
    setEmployees(res.data);
  };

  const remove = async (id) => {
    await api.delete(`/api/v1/emp/employees/${id}`);
    load();
  };

  useEffect(() => { load(); }, []);

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <Button variant="contained" onClick={() => nav("/add-employee")}>
          Add Employee
        </Button>

        <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
          <TextField
            label="Department"
            onChange={(e) => setFilters({ ...filters, department: e.target.value })}
          />
          <TextField
            label="Position"
            onChange={(e) => setFilters({ ...filters, position: e.target.value })}
          />
          <Button variant="outlined" onClick={search}>Search</Button>
        </div>

        <TableContainer component={Paper} sx={{ marginTop: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Position</TableCell>
                <TableCell>Picture</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {employees.map(emp => (
                <TableRow key={emp._id}>
                  <TableCell>{emp.first_name} {emp.last_name}</TableCell>
                  <TableCell>{emp.email}</TableCell>
                  <TableCell>{emp.department}</TableCell>
                  <TableCell>{emp.position}</TableCell>
                  <TableCell>
                    {emp.profile_picture && (
                      <img
                        src={`http://localhost:5000/${emp.profile_picture}`}
                        width="50"
                        alt=""
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    <Button onClick={() => nav(`/edit/${emp._id}`)}>Edit</Button>
                    <Button color="error" onClick={() => remove(emp._id)}>Delete</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>

          </Table>
        </TableContainer>
      </div>
    </>
  );
}
