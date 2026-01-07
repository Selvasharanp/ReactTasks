import {
  Navbar,
  Nav,
  Container,
  Card,
  Button,
  Form,
  Accordion,
  Carousel,
  Row,
  Col,
} from "react-bootstrap";

function App() {
  return (
    <>
      {/* NAVBAR */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#">React Bootstrap App</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link href="#">Home</Nav.Link>
            <Nav.Link href="#">About</Nav.Link>
            <Nav.Link href="#">Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className="mt-4">

        {/* CAROUSEL */}
        <Carousel className="mb-4">
          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://picsum.photos/900/300?random=1"
              alt="Slide 1"
            />
            <Carousel.Caption>
              <h3>First Slide</h3>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100"
              src="https://picsum.photos/900/300?random=2"
              alt="Slide 2"
            />
            <Carousel.Caption>
              <h3>Second Slide</h3>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>

        {/* CARDS */}
        <Row className="mb-4">
          <Col md={4}>
            <Card>
              <Card.Img
                variant="top"
                src=""
              />
              <Card.Body>
                <Card.Title>Card One</Card.Title>
                <Card.Text>
                  This is a simple card example.
                </Card.Text>
                <Button variant="primary">Click</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Card Two</Card.Title>
                <Card.Text>
                  React Bootstrap cards are reusable.
                </Card.Text>
                <Button variant="success">Submit</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card>
              <Card.Body>
                <Card.Title>Card Three</Card.Title>
                <Card.Text>
                  Clean UI with Bootstrap components.
                </Card.Text>
                <Button variant="danger">Delete</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* FORM */}
        <Form className="mb-4">
          <h4>Contact Form</h4>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control type="text" placeholder="Enter name" />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" placeholder="Enter email" />
          </Form.Group>

          <Button variant="primary">Submit</Button>
        </Form>

        {/* ACCORDION */}
        <Accordion className="mb-4">
          <Accordion.Item eventKey="0">
            <Accordion.Header>What is React?</Accordion.Header>
            <Accordion.Body>
              React is a JavaScript library for building user interfaces.
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1">
            <Accordion.Header>What is Bootstrap?</Accordion.Header>
            <Accordion.Body>
              Bootstrap is a CSS framework for responsive design.
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

      </Container>
    </>
  );
}

export default App;
