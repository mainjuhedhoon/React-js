import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import 'bootstrap/dist/css/bootstrap.min.css';

function BasicExample() {
  return (
<Navbar expand="lg" className="bg-black">
  <Container>
    <Navbar.Brand className="text-white">React-Bootstrap</Navbar.Brand>
    <Navbar.Toggle aria-controls="basic-navbar-nav" />
    <Navbar.Collapse id="basic-navbar-nav">
      <Nav className="me-auto">
        <Nav.Link className="text-white">Home</Nav.Link>
        <Nav.Link className="text-white">Link</Nav.Link>
        <NavDropdown title="Dropdown" id="basic-nav-dropdown" className="text-white">
          <NavDropdown.Item>Action</NavDropdown.Item>
        </NavDropdown>
      </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>);
}

export default BasicExample;