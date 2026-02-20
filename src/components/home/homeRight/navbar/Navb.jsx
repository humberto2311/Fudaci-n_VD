import { Navbar, Nav, Container } from 'react-bootstrap';
import './Navb.css';

export default function Navb() {
  return (
    <Navbar collapseOnSelect expand="lg" variant="dark" className="navbar-lex">
      <Container fluid className="full-width-container">
        <Navbar.Brand href="#" className="d-lg-none">
          {/* Espacio para logo en móvil si lo deseas */}
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav>
            <Nav.Link href="#inicio">INICIO</Nav.Link>
            <Nav.Link href="#nosotros">NOSOTROS</Nav.Link>
            <Nav.Link href="#soluciones">SOLUCIONES</Nav.Link>
            <Nav.Link href="#hitos">HITOS</Nav.Link>
            <Nav.Link href="#contacto" className="btn-contacto-oval">
              CONTACTO
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}