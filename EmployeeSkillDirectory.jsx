import React, { useState } from "react";
import { Container, Table, Form } from "react-bootstrap";

export default function EmployeeSkillDirectory() {
  const [search, setSearch] = useState("");

  // Sample Employee Data
  const employees = [
    {
      id: 1,
      name: "Arun ",
      role: "Frontend Developer",
      skills: "React, JavaScript, HTML, CSS",
      department: "Web Development",
    },
    {
      id: 2,
      name: "DEEPAK",
      role: "Backend Developer",
      skills: "Node.js, Express, MongoDB",
      department: "Backend Engineering",
    },
    {
      id: 3,
      name: "HARISH",
      role: "Full Stack Developer",
      skills: "React, Node.js, MySQL, REST API",
      department: "Full Stack Development",
    },
    {
      id: 4,
      name: "MOORTHY",
      role: "UI/UX Designer",
      skills: "Figma, Adobe XD, Wireframing",
      department: "Design",
    },
    {
      id: 5,
      name: "INFANT NIDHARSAN",
      role: "DevOps Engineer",
      skills: "AWS, Docker, Jenkins, Kubernetes",
      department: "Cloud & DevOps",
    },
  ];

  
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.role.toLowerCase().includes(search.toLowerCase()) ||
      emp.skills.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4"> Employee Skill Directory</h2>

      {/* Search Box */}
      <Form className="mb-4">
        <Form.Control
          type="text"
          placeholder=" Search by name, skill, role, or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Form>

      {/* Employee Table */}
      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Skills</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.role}</td>
                <td>{emp.skills}</td>
                <td>{emp.department}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}
