import React, { useState } from "react";
import { Container, Form, Button, Table, Badge } from "react-bootstrap";

export default function ProjectDashboard() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({
    project: "",
    task: "",
    priority: "Medium",
    status: "To Do",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add new task
  const addTask = (e) => {
    e.preventDefault();
    if (formData.task.trim() === "" || formData.project.trim() === "") return;

    const newTask = {
      id: Date.now(),
      project: formData.project,
      task: formData.task,
      priority: formData.priority,
      status: formData.status,
    };

    setTasks([...tasks, newTask]);
    setFormData({ project: "", task: "", priority: "Medium", status: "To Do" });
  };

  // Update task status
  const updateStatus = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4"> Project Management Dashboard</h2>

      {/* Add Task Form */}
      <Form onSubmit={addTask} className="p-4 shadow rounded bg-light mb-4">
        <Form.Group className="mb-3">
          <Form.Label>Project Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter project name"
            name="project"
            value={formData.project}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Task</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter task description"
            name="task"
            value={formData.task}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Priority</Form.Label>
          <Form.Select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="High"> High</option>
            <option value="Medium"> Medium</option>
            <option value="Low">Low</option>
          </Form.Select>
        </Form.Group>

        <Button type="submit" variant="primary">
           Add Task
        </Button>
      </Form>

      {/* Task Table */}
      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Project</th>
            <th>Task</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Update Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length > 0 ? (
            tasks.map((task, index) => (
              <tr key={task.id}>
                <td>{index + 1}</td>
                <td>{task.project}</td>
                <td>{task.task}</td>
                <td>
                  {task.priority === "High" && <Badge bg="danger">High</Badge>}
                  {task.priority === "Medium" && <Badge bg="warning">Medium</Badge>}
                  {task.priority === "Low" && <Badge bg="success">Low</Badge>}
                </td>
                <td>
                  {task.status === "To Do" && <Badge bg="secondary">To Do</Badge>}
                  {task.status === "In Progress" && <Badge bg="info">In Progress</Badge>}
                  {task.status === "Completed" && <Badge bg="success">Completed</Badge>}
                </td>
                <td>
                  <Form.Select
                    value={task.status}
                    onChange={(e) => updateStatus(task.id, e.target.value)}
                    size="sm"
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </Form.Select>
                </td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="text-center">
                 No tasks yet! Add a task to get started.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}
