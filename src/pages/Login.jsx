// src/pages/Login.jsx
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("isLoggedIn", "true");
    navigate("/"); // regresa a la landing
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>🔐 Iniciar Sesión</h1>
      <p>Haz clic para iniciar sesión y acceder a las secciones.</p>
      <button onClick={handleLogin}>Iniciar Sesión</button>
    </div>
  );
}
