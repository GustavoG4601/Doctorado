import { Container, Card, Row, Col } from "react-bootstrap";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { useEffect, useState } from "react";

// 📊 Datos de ejemplo para avance
const dataAvance = [
  { periodo: "2021-1", avance: 65 },
  { periodo: "2021-2", avance: 70 },
  { periodo: "2022-1", avance: 75 },
  { periodo: "2022-2", avance: 80 },
  { periodo: "2023-1", avance: 85 },
];

// 🎨 Paleta institucional
const COLORS = ["#1A1740", "#F2B632"];

export default function Estadisticas() {
  const [documentos, setDocumentos] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("documentos");
    if (saved) {
      setDocumentos(JSON.parse(saved));
    }
  }, []);

  // 📌 Contar documentos por categoría
  const categoriaData = Object.values(
    documentos.reduce((acc, doc) => {
      if (!acc[doc.categoria]) {
        acc[doc.categoria] = { categoria: doc.categoria, cantidad: 0 };
      }
      acc[doc.categoria].cantidad++;
      return acc;
    }, {})
  );

  return (
    <Container className="py-4">
      <h2 className="mb-4 text-center" style={{ color: "#1A1740", fontWeight: "bold" }}>
        Panel de Estadísticas
      </h2>

      <Row>
        <Col md={6}>
          <Card className="p-3 shadow-sm border-0 mb-4" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="text-center mb-3" style={{ color: "#1A1740" }}>
              Avance por periodo
            </h5>
            <LineChart width={400} height={250} data={dataAvance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="periodo" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="avance"
                stroke="#1A1740"
                strokeWidth={2}
                dot={{ fill: "#F2B632", r: 5 }}
              />
            </LineChart>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3 shadow-sm border-0 mb-4" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="text-center mb-3" style={{ color: "#1A1740" }}>
              Documentos por categoría
            </h5>
            <BarChart width={400} height={250} data={categoriaData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="categoria" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="cantidad" fill="#F2B632" />
            </BarChart>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Card className="p-3 shadow-sm border-0 mb-4" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="text-center mb-3" style={{ color: "#1A1740" }}>
              Porcentaje por categoría
            </h5>
            <PieChart width={300} height={250}>
              <Pie
                data={categoriaData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="cantidad"
                label
              >
                {categoriaData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3 shadow-sm border-0 mb-4" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="text-center mb-3" style={{ color: "#1A1740" }}>
              Avance acumulado
            </h5>
            <AreaChart width={400} height={250} data={dataAvance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="periodo" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="avance"
                stroke="#F2B632"
                fill="#F2B632"
                fillOpacity={0.4}
              />
            </AreaChart>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
