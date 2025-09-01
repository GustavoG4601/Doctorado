import { Container, Row, Col, Card } from "react-bootstrap";
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  LineChart, Line,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";

const dataPie = [
  { name: "Activos", value: 120 },
  { name: "Graduados", value: 80 },
];

const dataBar = [
  { semestre: "2021-1", estudiantes: 40 },
  { semestre: "2021-2", estudiantes: 60 },
  { semestre: "2022-1", estudiantes: 50 },
  { semestre: "2022-2", estudiantes: 70 },
];

const dataLine = [
  { year: "2020", inscripciones: 30 },
  { year: "2021", inscripciones: 45 },
  { year: "2022", inscripciones: 50 },
  { year: "2023", inscripciones: 65 },
  { year: "2024", inscripciones: 80 },
];

const dataRadar = [
  { area: "Investigación", value: 90 },
  { area: "Docencia", value: 75 },
  { area: "Extensión", value: 60 },
  { area: "Internacionalización", value: 40 },
];

// Paleta institucional
const COLORS = ["#1A1740", "#F2B632"];

export default function Dashboard() {
  return (
    <Container className="py-4">
      <h2 className="mb-4 text-center" style={{ color: "#1A1740", fontWeight: "bold" }}>
        Dashboard Doctorado
      </h2>

      <Row className="mb-4">
        <Col md={6}>
          <Card className="p-3 shadow-sm border-0" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="text-center" style={{ color: "#1A1740" }}>
              Distribución de estudiantes
            </h5>
            <PieChart width={300} height={250}>
              <Pie
                data={dataPie}
                cx="50%"
                cy="50%"
                outerRadius={80}
                dataKey="value"
                label
              >
                {dataPie.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3 shadow-sm border-0" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="text-center" style={{ color: "#1A1740" }}>
              Estudiantes por semestre
            </h5>
            <BarChart width={400} height={250} data={dataBar}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="semestre" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="estudiantes" fill="#F2B632" />
            </BarChart>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Card className="p-3 shadow-sm border-0" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="text-center" style={{ color: "#1A1740" }}>
              Inscripciones por año
            </h5>
            <LineChart width={400} height={250} data={dataLine}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="inscripciones"
                stroke="#1A1740"
                strokeWidth={2}
                dot={{ fill: "#F2B632", r: 5 }}
              />
            </LineChart>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="p-3 shadow-sm border-0" style={{ backgroundColor: "#f5f5f5" }}>
            <h5 className="text-center" style={{ color: "#1A1740" }}>
              Áreas de desarrollo
            </h5>
            <RadarChart outerRadius={90} width={400} height={250} data={dataRadar}>
              <PolarGrid />
              <PolarAngleAxis dataKey="area" />
              <PolarRadiusAxis />
              <Radar
                name="Nivel"
                dataKey="value"
                stroke="#F2B632"
                fill="#F2B632"
                fillOpacity={0.6}
              />
              <Legend />
            </RadarChart>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
