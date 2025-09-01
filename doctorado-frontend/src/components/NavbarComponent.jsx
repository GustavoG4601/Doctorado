import { Navbar, Nav, Container, NavDropdown, Button } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { usePeriodo } from "../context/PeriodoContext";

export default function NavbarComponent() {
  const { periodo, setPeriodo } = usePeriodo();
  const location = useLocation();
  const navigate = useNavigate();

  const periodos = ["2025-1", "2025-2", "2026-1", "2026-2"];

  const navLinks = [
    { path: "/dashboard", label: "Inicio" },
    { path: "/documentos", label: "Documentos" },
    { path: "/estadisticas", label: "Estadísticas" },
    { path: "/cronograma", label: "Cronograma" },
    { path: "/tablas", label: "Tablas" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("userLogged"); // eliminar sesión
    navigate("/"); // redirigir al login
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className="shadow-sm"
      style={{ backgroundColor: "#1A1740" }} // azul institucional
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/dashboard"
          className="fw-bold"
          style={{ color: "#F2B632" }} // dorado
        >
          Doctorado
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" style={{ borderColor: "#F2B632" }} />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {navLinks.map((link) => (
              <Nav.Link
                as={Link}
                key={link.path}
                to={link.path}
                active={location.pathname === link.path}
                style={{
                  color: location.pathname === link.path ? "#F2B632" : "#ffffff",
                  fontWeight: location.pathname === link.path ? "bold" : "normal",
                }}
              >
                {link.label}
              </Nav.Link>
            ))}
          </Nav>

          <Nav>
            {/* Selector de periodo */}
            <NavDropdown
              title={
                <span style={{ color: "#F2B632", fontWeight: "bold" }}>
                  Periodo: {periodo}
                </span>
              }
              align="end"
              menuVariant="dark"
            >
              {periodos.map((p) => (
                <NavDropdown.Item
                  key={p}
                  onClick={() => setPeriodo(p)}
                  style={{
                    fontWeight: periodo === p ? "bold" : "normal",
                    color: periodo === p ? "#F2B632" : "#000000",
                  }}
                >
                  {p}
                </NavDropdown.Item>
              ))}
            </NavDropdown>

            {/* Botón de cerrar sesión */}
            <Button
              variant="outline-light"
              size="sm"
              className="ms-3"
              style={{ borderColor: "#F2B632", color: "#F2B632", fontWeight: "bold" }}
              onClick={handleLogout}
            >
              Cerrar sesión
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
