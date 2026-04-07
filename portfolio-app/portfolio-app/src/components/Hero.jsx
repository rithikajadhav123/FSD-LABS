import React from 'react';
import { Container, Badge } from 'react-bootstrap';

const Hero = () => {
  return (
    <Container id="home" className="text-center py-5">
      <h1 className="display-4">Hi, I'm Rithika 👋</h1>
      <p className="lead">Frontend Developer | React Enthusiast</p>
      <Badge bg="success">Available for Work</Badge>
    </Container>
  );
};

export default Hero;