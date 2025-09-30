import React, { useState } from "react";
import { Container, Form, Button, Row, Col, Alert } from "react-bootstrap";

export default function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    rating: "",
    feedback: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.name && formData.email && formData.course && formData.rating && formData.feedback) {
      setSubmitted(true);
      // Here you can send data to API or backend
      console.log("Feedback Submitted:", formData);
      setFormData({ name: "", email: "", course: "", rating: "", feedback: "" });
    } else {
      setSubmitted(false);
      alert("Please fill all fields before submitting!");
    }
  };

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Course Feedback & Review</h2>

      {submitted && (
        <Alert variant="success" className="text-center">
          Thank you! Your feedback has been submitted successfully.
        </Alert>
      )}

      <Form onSubmit={handleSubmit} className="p-4 shadow rounded bg-light">
        <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="name">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter your name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="email">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter your email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="course">
              <Form.Label>Select Course</Form.Label>
              <Form.Select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >
                <option value="">-- Select a Course --</option>
                <option>Web Development</option>
                <option>Backend Engineering</option>
                <option>Full Stack Development</option>
                <option>UI/UX Design</option>
                <option>Cloud & DevOps</option>
                <option>Data Science</option>
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="rating">
              <Form.Label>Rating (1-5)</Form.Label>
              <Form.Select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                required
              >
                <option value="">-- Rate the Course --</option>
                <option value="5">Excellent</option>
                <option value="4"> Very Good</option>
                <option value="3"> Good</option>
                <option value="2"> Fair</option>
                <option value="1"> Poor</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3" controlId="feedback">
          <Form.Label>Feedback / Review</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            placeholder="Write your feedback here..."
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <div className="text-center">
          <Button variant="primary" type="submit" size="lg">
            Submit Feedback
          </Button>
        </div>
      </Form>
    </Container>
  );
}
