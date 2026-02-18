import MouseTracker from "./components/MouseTracker";
export default function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <MouseTracker
        render={(position) => (
          <div
            style={{
              backgroundColor: "#282c34",
              color: "white",
              padding: "20px",
            }}
          >
            <h2>Área 1: Renderização de Texto</h2>
            <p style={{ fontSize: "24px", fontWeight: "bold" }}>
              X: {position.x}, Y: {position.y}
            </p>
            <p>(Mexa o mouse dentro da caixa preta)</p>
          </div>
        )}
      />

      <MouseTracker
        render={(position) => (
          <div
            style={{
              backgroundColor: "#f0f0f0",
              color: "#333",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <h2 style={{ padding: "20px", margin: 0 }}>
              Área 2: Renderização Visual
            </h2>
            <p style={{ padding: "0 20px" }}>
              (Desça a tela e mexa o mouse nesta área c)
            </p>

            <div
              style={{
                position: "absolute",
                top: position.y,
                left: position.x,
                width: "40px",
                height: "40px",
                backgroundColor: "#e74c3c",
                borderRadius: "50%",
                pointerEvents: "none", // Isso impede a bolinha de atrapalhar o evento do mouse
                transform: "translate(-50%, -50%)", // Deixa o centro da bolinha no meio do cursor
              }}
            />
          </div>
        )}
      />
    </div>
  );
}
