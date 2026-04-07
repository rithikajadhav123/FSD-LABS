import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Projects = () => {
  return (
    <Container id="projects" className="py-5">
      <h2 className="text-center mb-4">My Projects</h2>

      <Row>
        {/* Project 1 */}
        <Col lg={4} md={6} className="mb-4">
          <Card className="shadow project-card">
            <Card.Img 
              variant="top" 
              src="https://picsum.photos/300/200?random=1"
            />
            <Card.Body>
              <Card.Title>Project 1</Card.Title>
              <Card.Text>React Web App</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Project 2 */}
        <Col lg={4} md={6} className="mb-4">
          <Card className="shadow project-card">
            <Card.Img 
              variant="top" 
              src="https://picsum.photos/300/200?random=2"
            />
            <Card.Body>
              <Card.Title>Project 2</Card.Title>
              <Card.Text>Portfolio Website</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Project 3 */}
        <Col lg={4} md={6} className="mb-4">
          <Card className="shadow project-card">
            <Card.Img 
              variant="top" 
              src="https://picsum.photos/300/200?random=3"
            />
            <Card.Body>
              <Card.Title>Project 3</Card.Title>
              <Card.Text>Full Stack App</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Projects;