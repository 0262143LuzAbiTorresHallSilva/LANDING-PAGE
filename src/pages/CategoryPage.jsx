// src/pages/CategoryPage.jsx
import { useParams, useNavigate } from "react-router-dom";

export default function CategoryPage() {
  const { nombre } = useParams(); // obtiene el nombre desde la URL
  const navigate = useNavigate();

  const goBack = () => {
    navigate("/");
  };

  const formattedName =
    nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>📦 Estás dentro de: {formattedName}</h1>
      <p>Aquí podrías mostrar productos o información de {formattedName}.</p>

      <button
        onClick={goBack}
        style={{
          marginTop: "2rem",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          border: "none",
          background: "#0077cc",
          color: "white",
          cursor: "pointer",
        }}
      >
        ← Regresar a la Landing
      </button>
    </div>
  );
}
