import { useState, useEffect } from "react";
import { Container, Table, Button, Form, Row, Col } from "react-bootstrap";

export default function Documentos() {
  const [documentos, setDocumentos] = useState(() => {
    const saved = localStorage.getItem("documentos");
    return saved ? JSON.parse(saved) : [];
  });

  const [nuevoDoc, setNuevoDoc] = useState({ nombre: "", categoria: "", file: null });
  const [search, setSearch] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");

  useEffect(() => {
    localStorage.setItem("documentos", JSON.stringify(documentos));
  }, [documentos]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!nuevoDoc.nombre || !nuevoDoc.categoria || !nuevoDoc.file) return;

    if (nuevoDoc.file.size > 5 * 1024 * 1024) {
      alert("El archivo es demasiado grande (máx. 5MB)");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const nuevo = {
        id: Date.now(),
        nombre: nuevoDoc.nombre.trim(),
        categoria: nuevoDoc.categoria.trim(),
        fileName: nuevoDoc.file.name,
        fileData: reader.result,
      };

      setDocumentos((prev) => [...prev, nuevo]);
      setNuevoDoc({ nombre: "", categoria: "", file: null });
    };

    reader.readAsDataURL(nuevoDoc.file);
  };

  const handleDelete = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este documento?")) {
      setDocumentos(documentos.filter((doc) => doc.id !== id));
    }
  };

  const handleDownload = (doc) => {
    const link = document.createElement("a");
    link.href = doc.fileData;
    link.download = doc.fileName;
    link.click();
  };

  const filteredDocs = documentos.filter((doc) => {
    const matchSearch =
      doc.nombre.toLowerCase().includes(search.toLowerCase()) ||
      doc.categoria.toLowerCase().includes(search.toLowerCase());

    const matchCategoria =
      categoriaFiltro === "Todas" || doc.categoria === categoriaFiltro;

    return matchSearch && matchCategoria;
  });

  const categoriasUnicas = ["Todas", ...new Set(documentos.map((doc) => doc.categoria))];

  return (
    <Container className="py-4">
      <h2
        className="mb-3 text-center"
        style={{ color: "#1A174D", fontWeight: "bold" }}
      >
         Gestión de Documentos
      </h2>

      {/* Formulario */}
      <Form onSubmit={handleAdd} className="mb-4">
        <Row className="g-2">
          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Nombre del documento"
              value={nuevoDoc.nombre}
              onChange={(e) =>
                setNuevoDoc({ ...nuevoDoc, nombre: e.target.value })
              }
              required
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="text"
              placeholder="Categoría"
              value={nuevoDoc.categoria}
              onChange={(e) =>
                setNuevoDoc({ ...nuevoDoc, categoria: e.target.value })
              }
              required
            />
          </Col>
          <Col md={3}>
            <Form.Control
              type="file"
              accept=".pdf,.doc,.docx,.xlsx"
              onChange={(e) =>
                setNuevoDoc({ ...nuevoDoc, file: e.target.files[0] })
              }
              required
            />
          </Col>
          <Col md={3}>
            <Button
              type="submit"
              style={{ backgroundColor: "#F2B705", border: "none", color: "#1A174D", fontWeight: "bold" }}
              className="w-100"
            >
               Añadir
            </Button>
          </Col>
        </Row>
      </Form>

      {/* Buscador y filtro */}
      <Row className="mb-3">
        <Col md={6}>
          <Form.Control
            type="text"
            placeholder=" Buscar por nombre o categoría..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
        <Col md={3}>
          <Form.Select
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
          >
            {categoriasUnicas.map((cat, i) => (
              <option key={i} value={cat}>
                {cat}
              </option>
            ))}
          </Form.Select>
        </Col>
      </Row>

      {/* Tabla */}
      <Table bordered hover responsive>
        <thead style={{ backgroundColor: "#1A174D", color: "#F2B705" }}>
          <tr>
            <th>#</th>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Archivo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filteredDocs.length > 0 ? (
            filteredDocs.map((doc, index) => (
              <tr key={doc.id}>
                <td>{index + 1}</td>
                <td>{doc.nombre}</td>
                <td>{doc.categoria}</td>
                <td>{doc.fileName}</td>
                <td>
                  <Button
                    size="sm"
                    style={{ backgroundColor: "#1A174D", border: "none", color: "#F2B705" }}
                    className="me-2"
                    onClick={() => window.open(doc.fileData, "_blank")}
                  >
                     Ver
                  </Button>
                  <Button
                    size="sm"
                    style={{ backgroundColor: "#F2B705", border: "none", color: "#1A174D", fontWeight: "bold" }}
                    className="me-2"
                    onClick={() => handleDownload(doc)}
                  >
                    ⬇ Descargar
                  </Button>
                  <Button
                    size="sm"
                    style={{ backgroundColor: "#a83232", border: "none" }}
                    onClick={() => handleDelete(doc.id)}
                  >
                     Eliminar
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center" style={{ color: "#1A174D" }}>
                 No se encontraron documentos
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}
