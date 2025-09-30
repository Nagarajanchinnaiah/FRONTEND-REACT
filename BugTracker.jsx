import React, { useState } from "react";
import { Container, Form, Button, Table, Badge } from "react-bootstrap";

export default function BugTracker() {
  const [bugs, setBugs] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    severity: "Low",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add new bug
  const addBug = (e) => {
    e.preventDefault();
    if (formData.title.trim() === "") return;

    const newBug = {
      id: Date.now(),
      title: formData.title,
      severity: formData.severity,
      status: "Open",
    };

    setBugs([...bugs, newBug]);
    setFormData({ title: "", severity: "Low" });
  };

  // Toggle status
  const toggleStatus = (id) => {
    setBugs(
      bugs.map((bug) =>
        bug.id === id
          ? { ...bug, status: bug.status === "Open" ? "Resolved" : "Open" }
          : bug
      )
    );
  };

  // Delete bug
  const deleteBug = (id) => {
    setBugs(bugs.filter((bug) => bug.id !== id));
  };

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4"> Bug / Issue Tracker</h2>

      {/* Add Bug Form */}
      <Form onSubmit={addBug} className="p-3 shadow rounded bg-light mb-4">
        <Form.Group className="mb-3">
          <Form.Label>Bug Title / Issue</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter bug or issue..."
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Severity</Form.Label>
          <Form.Select
            name="severity"
            value={formData.severity}
            onChange={handleChange}
          >
            <option value="Low"> Low</option>
            <option value="Medium"> Medium</option>
            <option value="High"> High</option>
          </Form.Select>
        </Form.Group>

        <Button variant="danger" type="submit">
          Report Bug
        </Button>
      </Form>

      {/* Bug Table */}
      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Issue</th>
            <th>Severity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bugs.length > 0 ? (
            bugs.map((bug, index) => (
              <tr key={bug.id}>
                <td>{index + 1}</td>
                <td>{bug.title}</td>
                <td>
                  {bug.severity === "High" && <Badge bg="danger">High</Badge>}
                  {bug.severity === "Medium" && <Badge bg="warning">Medium</Badge>}
                  {bug.severity === "Low" && <Badge bg="success">Low</Badge>}
                </td>
                <td>
                  {bug.status === "Open" ? (
                    <Badge bg="warning">Open</Badge>
                  ) : (
                    <Badge bg="success">Resolved</Badge>
                  )}
                </td>
                <td>
                  <Button
                    variant={bug.status === "Open" ? "success" : "secondary"}
                    size="sm"
                    className="me-2"
                    onClick={() => toggleStatus(bug.id)}
                  >
                    {bug.status === "Open" ? "Resolve" : "Reopen"}
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteBug(bug.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                 No bugs reported! All systems running fine.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}
