import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Card, Button, Form } from 'react-bootstrap'

export default function Login() {
  const [user, setUser] = useState("")
  const [pass, setPass] = useState("")
  const [isRegister, setIsRegister] = useState(false) // alternar entre login y registro
  const navigate = useNavigate()

  // Función para guardar usuario en localStorage
  const handleRegister = (e) => {
    e.preventDefault()
    if (!user || !pass) {
      alert("Complete todos los campos")
      return
    }

    const users = JSON.parse(localStorage.getItem("users")) || []
    if (users.find(u => u.user === user)) {
      alert("Ese usuario ya existe")
      return
    }

    users.push({ user, pass })
    localStorage.setItem("users", JSON.stringify(users))
    alert("Usuario creado con éxito ✅")
    setIsRegister(false) // volver al login
    setUser("")
    setPass("")
  }

  // Función para validar login
  const handleLogin = (e) => {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem("users")) || []
    const exists = users.find(u => u.user === user && u.pass === pass)

    if (exists) {
      alert("Bienvenido " + user)
      navigate('/dashboard')
    } else {
      alert("Usuario o contraseña incorrectos ❌")
    }
  }

  return (
    <div 
      className="d-flex align-items-center justify-content-center vh-100" 
      style={{ background: "linear-gradient(135deg, #1A174D 60%, #F2B705 100%)" }}
    >
      <Card className="p-4 shadow-lg rounded-4" style={{ minWidth: "350px", border: "2px solid #1A174D" }}>
        <h3 className="text-center mb-3" style={{ color: "#1A174D", fontWeight: "bold" }}>
          {isRegister ? "Crear Cuenta" : "Login Doctorado"}
        </h3>

        <Form onSubmit={isRegister ? handleRegister : handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label style={{ color: "#1A174D", fontWeight: "500" }}>Usuario</Form.Label>
            <Form.Control type="text" value={user} onChange={(e)=>setUser(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label style={{ color: "#1A174D", fontWeight: "500" }}>Contraseña</Form.Label>
            <Form.Control type="password" value={pass} onChange={(e)=>setPass(e.target.value)} />
          </Form.Group>

          <Button 
            type="submit" 
            className="w-100 mt-2"
            style={{ backgroundColor: "#F2B705", border: "none", color: "#1A174D", fontWeight: "bold" }}
          >
            {isRegister ? "Registrar" : "Ingresar"}
          </Button>
        </Form>

        <div className="text-center mt-3">
          <Button 
            variant="link" 
            style={{ color: "#1A174D", fontWeight: "bold" }}
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "¿Ya tienes cuenta? Inicia sesión" : "¿No tienes cuenta? Regístrate"}
          </Button>
        </div>
      </Card>
    </div>
  )
}
