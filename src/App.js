import React from "react";
// Import necessary UI components from react-bootstrap
import { Navbar, Container, Nav, Card, Row, Col, Form, Button } from "react-bootstrap";
// Ensure Bootstrap CSS is applied to the layout
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <>
      {/*WRAPPER: The main application container */}
      <div className="App">
        
        {/* NAVIGATION: Dark themed responsive navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">My Project</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        {/* HERO SECTION: A centered heading with vertical margin */}
        <Container className="my-5">
          <h1 className="text-center">Welcome to My React-Bootstrap App</h1>
        </Container>

        {/*  CONTENT GRID: Three cards layout using Bootstrap's Row/Col system */}
        <Container className="mb-5">
          <Row className="g-4">
            <Col md={4}>
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>Feature One</Card.Title>
                  <Card.Text>Explaining the first major feature of our React application.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>Feature Two</Card.Title>
                  <Card.Text>Highlighting the integration of external UI libraries like Bootstrap.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="h-100">
                <Card.Body>
                  <Card.Title>Feature Three</Card.Title>
                  <Card.Text>Ensuring responsiveness across mobile and desktop devices.</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>

        {/*  CONTACT FORM: Using React-Bootstrap Form components */}
        <Container className="bg-light p-5 rounded mb-5">
          <h2 className="mb-4">Get In Touch</h2>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3" controlId="formBasicSubject">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control type="text" placeholder="Inquiry" />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3" controlId="formBasicMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Type your message here..." />
            </Form.Group>

            <Button variant="primary" type="submit">
              Submit Message
            </Button>
          </Form>
        </Container>

      </div>
    </>
  );
}

export default App;