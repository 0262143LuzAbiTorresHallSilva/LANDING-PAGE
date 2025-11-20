// src/pages/Landing.jsx
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleCategoryClick = (category) => {
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      navigate(`/categoria/${category.toLowerCase()}`); // 👈 cambia según la categoría
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  const categories = [
    { name: "Cámaras", color: "#f9c74f" },
    { name: "Micrófonos", color: "#90be6d" },
    { name: "Teles", color: "#577590" },
    { name: "Luces", color: "#f94144" },
  ];

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>🎬 Bienvenido a la Tienda Tech</h1>
      <p>Haz clic en una categoría para explorar</p>

      {isLoggedIn && (
        <button
          onClick={handleLogout}
          style={{
            background: "#222",
            color: "#fff",
            border: "none",
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            cursor: "pointer",
            marginTop: "1rem",
          }}
        >
          Cerrar sesión
        </button>
      )}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
          marginTop: "2rem",
        }}
      >
        {categories.map((c) => (
          <div
            key={c.name}
            onClick={() => handleCategoryClick(c.name)}
            style={{
              background: c.color,
              color: "#fff",
              width: "150px",
              height: "100px",
              lineHeight: "100px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1.2rem",
              transition: "0.3s",
            }}
          >
            {c.name}
          </div>
        ))}
      </div>
    </div>
  );
}
