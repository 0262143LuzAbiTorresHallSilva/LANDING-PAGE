import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  const goToLanding = () => {
    navigate("/"); // 👈 Te lleva de regreso a la landing page
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>🎉 Bienvenida al Dashboard</h1>
      <p>Puedes mover cosas aquí porque estás logueada 😎</p>

      <div style={{ marginTop: "2rem" }}>
        <button onClick={handleLogout} style={{ marginRight: "1rem" }}>
          Cerrar sesión
        </button>
        <button onClick={goToLanding}>Ir a la Landing Page</button>
      </div>
    </div>
  );
}
