import React, { useState } from "react";
import { Table, Container, Button, Form, Row, Col } from "react-bootstrap";

export default function StudentListTable() {
  const [trainees, setTrainees] = useState([
    { id: 101, name: "SATHIYA", role: "Frontend Developer", skills: "React, JavaScript", course: "Web Development", fees: 20000, payAmount: "" },
    { id: 102, name: "NAVEEN", role: "Backend Developer", skills: "Node.js, MongoDB", course: "Backend Engineering", fees: 25000, payAmount: "" },
    { id: 103, name: "VINOTH", role: "Full Stack Developer", skills: "React, Node.js, MySQL", course: "Full Stack Development", fees: 30000, payAmount: "" },
    { id: 104, name: "MUKIL", role: "UI/UX Designer", skills: "Figma, Adobe XD", course: "UI/UX Design", fees: 18000, payAmount: "" },
    { id: 105, name: "KARTHIK", role: "DevOps Engineer", skills: "AWS, Docker, Jenkins", course: "Cloud & DevOps", fees: 28000, payAmount: "" },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  // Delete trainee
  const deleteTrainee = (id) => {
    setTrainees(trainees.filter((trainee) => trainee.id !== id));
  };

  // Change course
  const changeCourse = (id, newCourse) => {
    setTrainees(
      trainees.map((trainee) =>
        trainee.id === id ? { ...trainee, course: newCourse } : trainee
      )
    );
  };

  // Handle fee input change
  const handleFeeInput = (id, value) => {
    setTrainees(
      trainees.map((trainee) =>
        trainee.id === id ? { ...trainee, payAmount: value } : trainee
      )
    );
  };

  // Pay fees (reduce balance)
  const payFees = (id) => {
    setTrainees(
      trainees.map((trainee) => {
        if (trainee.id === id) {
          const amount = parseInt(trainee.payAmount) || 0;
          const newFees = trainee.fees - amount >= 0 ? trainee.fees - amount : 0;
          return { ...trainee, fees: newFees, payAmount: "" };
        }
        return trainee;
      })
    );
  };

  // Filter trainees by name or id
  const filteredTrainees = trainees.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.id.toString().includes(searchTerm)
  );

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Student Academy List</h2>

      {/* Search Box */}
      <Row className="mb-3">
        <Col md={6} className="mx-auto">
          <Form.Control
            type="text"
            placeholder="Search by Name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Col>
      </Row>

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Skills</th>
            <th>Course</th>
            <th>Fees (₹)</th>
            <th>Pay Fees</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTrainees.length > 0 ? (
            filteredTrainees.map((trainee) => (
              <tr key={trainee.id}>
                <td>{trainee.id}</td>
                <td>{trainee.name}</td>
                <td>{trainee.role}</td>
                <td>{trainee.skills}</td>
                <td>
                  <Form.Select
                    value={trainee.course}
                    onChange={(e) => changeCourse(trainee.id, e.target.value)}
                  >
                    <option>Web Development</option>
                    <option>Backend Engineering</option>
                    <option>Full Stack Development</option>
                    <option>UI/UX Design</option>
                    <option>Cloud & DevOps</option>
                    <option>Data Science</option>
                  </Form.Select>
                </td>
                <td>{trainee.fees}</td>
                <td>
                  <div className="d-flex">
                    <Form.Control
                      type="number"
                      placeholder="Enter amount"
                      value={trainee.payAmount}
                      onChange={(e) => handleFeeInput(trainee.id, e.target.value)}
                      className="me-2"
                    />
                    <Button
                      variant="success"
                      size="sm"
                      onClick={() => payFees(trainee.id)}
                    >
                      Pay
                    </Button>
                  </div>
                </td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteTrainee(trainee.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center text-muted">
                No trainee found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}
