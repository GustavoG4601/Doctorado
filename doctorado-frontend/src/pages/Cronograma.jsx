import { useState, useEffect } from "react";
import { 
  Container, 
  ProgressBar, 
  ListGroup, 
  Form, 
  Button, 
  Modal, 
  InputGroup 
} from "react-bootstrap";

export default function Cronograma() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("cronograma");
    return saved ? JSON.parse(saved) : [
      { id: 1, text: "Entrega de informes", done: true, anexos: [] },
      { id: 2, text: "Autoevaluación", done: false, anexos: [] },
      { id: 3, text: "Presentación en comité", done: false, anexos: [] },
    ];
  });

  const [show, setShow] = useState(false);
  const [activeTaskId, setActiveTaskId] = useState(null);
  const [newNote, setNewNote] = useState("");

  useEffect(() => {
    localStorage.setItem("cronograma", JSON.stringify(tasks));
  }, [tasks]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const addTask = () => {
    const text = prompt("Nueva actividad:");
    if (text) {
      setTasks([...tasks, { id: Date.now(), text, done: false, anexos: [] }]);
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setTasks(prev =>
          prev.map(t => 
            t.id === activeTaskId 
              ? { 
                  ...t, 
                  anexos: [...t.anexos, { 
                    type: "file", 
                    name: file.name, 
                    data: ev.target.result
                  }] 
                }
              : t
          )
        );
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    setTasks(tasks.map(t => 
      t.id === activeTaskId 
        ? { ...t, anexos: [...t.anexos, { type: "note", text: newNote }] }
        : t
    ));
    setNewNote("");
  };

  const removeAnexo = (taskId, index) => {
    setTasks(tasks.map(t => 
      t.id === taskId 
        ? { ...t, anexos: t.anexos.filter((_, i) => i !== index) }
        : t
    ));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const activeTask = tasks.find(t => t.id === activeTaskId);
  const completed = tasks.filter(t => t.done).length;
  const progress = (completed / tasks.length) * 100;

  return (
    <Container className="py-5">
      <h2 className="mb-4 fw-bold" style={{ color: "#1A1746" }}>
        Cronograma de Actividades
      </h2>
      
      {/* Barra de progreso con colores institucionales */}
      <ProgressBar 
        now={progress} 
        label={`${Math.round(progress)}%`} 
        className="mb-4 shadow-sm"
        style={{ height: "25px", backgroundColor: "#f1f3f5" }}
        variant="warning" // amarillo dorado
      />

      <Button 
        style={{ backgroundColor: "#1A1746", borderColor: "#1A1746" }}
        className="mb-4 fw-semibold shadow-sm"
        onClick={addTask}
      >
         Añadir Actividad
      </Button>

      <ListGroup>
        {tasks.map(task => (
          <ListGroup.Item 
            key={task.id} 
            className="d-flex justify-content-between align-items-center"
            style={{ 
              backgroundColor: "#F9FAFC", 
              borderLeft: task.done ? "6px solid #F0A500" : "6px solid #1A1746" 
            }}
          >
            <Form.Check 
              type="checkbox" 
              checked={task.done}
              onChange={() => toggleTask(task.id)}
              label={task.text} 
              style={{ color: "#1A1746", fontWeight: 500 }}
            />
            <div>
              <Button 
                size="sm" 
                style={{ backgroundColor: "#F0A500", borderColor: "#F0A500", color: "#fff" }}
                className="me-2"
                onClick={() => {
                  setActiveTaskId(task.id);
                  setShow(true);
                }}
              >
                 Anexos
              </Button>
              <Button 
                size="sm" 
                variant="danger" 
                onClick={() => removeTask(task.id)}
              >
                 Eliminar
              </Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {/* Modal de gestión de anexos */}
      <Modal show={show} onHide={() => setShow(false)} size="lg">
        <Modal.Header closeButton style={{ backgroundColor: "#1A1746", color: "#fff" }}>
          <Modal.Title className="fw-bold">
            {activeTask ? `Gestionar anexos: ${activeTask.text}` : "Gestionar anexos"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {activeTask ? (
            <>
              <Form.Group className="mb-3">
                <Form.Label className="fw-semibold">Subir archivos (PDF)</Form.Label>
                <Form.Control 
                  type="file" 
                  multiple 
                  accept="application/pdf" 
                  onChange={handleFileUpload} 
                />
              </Form.Group>

              <InputGroup className="mb-3">
                <Form.Control
                  type="text"
                  placeholder="Escribir nota"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <Button 
                  style={{ backgroundColor: "#F0A500", borderColor: "#F0A500" }}
                  onClick={handleAddNote}
                >
                   Nota
                </Button>
              </InputGroup>

              <h6 className="fw-bold" style={{ color: "#1A1746" }}>Anexos:</h6>
              {activeTask.anexos.length > 0 ? (
                <ul>
                  {activeTask.anexos.map((a, idx) => (
                    <li key={idx} className="mb-2">
                      {a.type === "file" ? (
                        <div>
                          📄 {a.name}{" "}
                          <Button
                            size="sm"
                            style={{ backgroundColor: "#1A1746", borderColor: "#1A1746", color: "#fff" }}
                            className="ms-2"
                            onClick={() => window.open(a.data, "_blank")}
                          >
                            Ver
                          </Button>
                        </div>
                      ) : (
                        `📝 ${a.text}`
                      )}
                      <Button
                        size="sm"
                        variant="outline-danger"
                        className="ms-2"
                        onClick={() => removeAnexo(activeTask.id, idx)}
                      >
                        Eliminar
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">No hay anexos aún.</p>
              )}
            </>
          ) : (
            <p className="text-muted">Selecciona una tarea para gestionar sus anexos.</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button 
            style={{ backgroundColor: "#F0A500", borderColor: "#F0A500" }} 
            onClick={() => setShow(false)}
          >
            Cerrar
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
