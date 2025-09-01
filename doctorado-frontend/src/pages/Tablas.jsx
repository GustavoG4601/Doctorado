// src/pages/Tablas.jsx
import { useState, useEffect } from "react";
import { Container, Form, Button, Table, Accordion } from "react-bootstrap";

export default function Tablas() {
  const [tablas, setTablas] = useState(() => {
    const saved = localStorage.getItem("tablas");
    return saved ? JSON.parse(saved) : [];
  });
  const [nombreTabla, setNombreTabla] = useState("");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    localStorage.setItem("tablas", JSON.stringify(tablas));
  }, [tablas]);

  const crearTabla = () => {
    if (!nombreTabla.trim()) return;
    setTablas([
      ...tablas,
      {
        id: Date.now(),
        nombre: nombreTabla,
        filas: [["", ""]],
      },
    ]);
    setNombreTabla("");
  };

  const editarCelda = (tablaId, filaIndex, colIndex, valor) => {
    setTablas(
      tablas.map((t) =>
        t.id === tablaId
          ? {
              ...t,
              filas: t.filas.map((fila, i) =>
                i === filaIndex
                  ? fila.map((celda, j) => (j === colIndex ? valor : celda))
                  : fila
              ),
            }
          : t
      )
    );
  };

  const agregarFila = (tablaId) => {
    setTablas(
      tablas.map((t) =>
        t.id === tablaId
          ? { ...t, filas: [...t.filas, Array(t.filas[0].length).fill("")] }
          : t
      )
    );
  };

  const agregarColumna = (tablaId) => {
    setTablas(
      tablas.map((t) =>
        t.id === tablaId
          ? { ...t, filas: t.filas.map((fila) => [...fila, ""]) }
          : t
      )
    );
  };

  const eliminarFila = (tablaId, index) => {
    setTablas(
      tablas.map((t) =>
        t.id === tablaId
          ? { ...t, filas: t.filas.filter((_, i) => i !== index) }
          : t
      )
    );
  };

  const eliminarTabla = (tablaId) => {
    if (window.confirm("¿Seguro que quieres eliminar esta tabla?")) {
      setTablas(tablas.filter((t) => t.id !== tablaId));
    }
  };

  const filtrar = (filas) => {
    if (!busqueda) return filas;
    return filas.filter((fila) =>
      fila.some((campo) =>
        campo.toLowerCase().includes(busqueda.toLowerCase())
      )
    );
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4 fw-bold" style={{ color: "#1A1746" }}>
         Gestión de Tablas (tipo Excel)
      </h2>

      {/* Crear nueva tabla */}
      <div className="d-flex gap-2 mb-3">
        <Form.Control
          type="text"
          placeholder="Nombre de la nueva tabla (ej: Estudiantes)"
          value={nombreTabla}
          onChange={(e) => setNombreTabla(e.target.value)}
        />
        <Button
          style={{ backgroundColor: "#1A1746", borderColor: "#1A1746" }}
          onClick={crearTabla}
        >
           Añadir Tabla
        </Button>
      </div>

      {/* Buscador */}
      <Form.Control
        type="text"
        placeholder="Buscar en todas las tablas..."
        className="mb-3"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Mostrar tablas */}
      <Accordion alwaysOpen>
        {tablas.map((tabla, idx) => (
          <Accordion.Item
            eventKey={String(idx)}
            key={tabla.id}
            style={{ border: "2px solid #1A1746", borderRadius: "6px" }}
          >
            <Accordion.Header>
              <span style={{ color: "#1A1746", fontWeight: "600" }}>
                {tabla.nombre}
              </span>
            </Accordion.Header>
            <Accordion.Body>
              <div className="d-flex gap-2 mb-2">
                <Button
                  size="sm"
                  style={{
                    backgroundColor: "#F0A500",
                    borderColor: "#F0A500",
                    color: "#fff",
                  }}
                  onClick={() => agregarFila(tabla.id)}
                >
                   Fila
                </Button>
                <Button
                  size="sm"
                  style={{
                    backgroundColor: "#1A1746",
                    borderColor: "#1A1746",
                    color: "#fff",
                  }}
                  onClick={() => agregarColumna(tabla.id)}
                >
                   Columna
                </Button>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => eliminarTabla(tabla.id)}
                >
                   Eliminar tabla
                </Button>
              </div>

              {tabla.filas.length > 0 ? (
                <Table
                  striped
                  bordered
                  hover
                  size="sm"
                  className="shadow-sm"
                  style={{ borderColor: "#1A1746" }}
                >
                  <thead style={{ backgroundColor: "#1A1746", color: "#fff" }}>
                    <tr>
                      {tabla.filas[0].map((_, i) => (
                        <th key={i}>Col {i + 1}</th>
                      ))}
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtrar(tabla.filas).map((fila, i) => (
                      <tr key={i}>
                        {fila.map((celda, j) => (
                          <td key={j}>
                            <Form.Control
                              type="text"
                              value={celda}
                              onChange={(e) =>
                                editarCelda(tabla.id, i, j, e.target.value)
                              }
                            />
                          </td>
                        ))}
                        <td>
                          <Button
                            size="sm"
                            variant="outline-danger"
                            onClick={() => eliminarFila(tabla.id, i)}
                          >
                            Eliminar fila
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <p>No hay filas. Usa "Añadir fila".</p>
              )}
            </Accordion.Body>
          </Accordion.Item>
        ))}
      </Accordion>
    </Container>
  );
}
