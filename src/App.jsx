import MouseTracker from "./components/MouseTracker.jsx";

export default function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <div style={{ flex: 1, backgroundColor: "#282c34", color: "white" }}>
        <MouseTracker
          render={(position) => (
            <div style={{ padding: "20px" }}>
              <h2>Área 1: Renderização de Texto</h2>
              <p style={{ fontSize: "24px", fontWeight: "bold" }}>
                X: {Math.round(position.x)}, Y: {Math.round(position.y)}
              </p>
              <p>(Mexa o mouse nesta área escura)</p>
            </div>
          )}
        />
      </div>
      <div
        style={{
          flex: 1,
          backgroundColor: "#f0f0f0",
          color: "#333",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <MouseTracker
          render={(position) => (
            <div style={{ padding: "20px", height: "100%" }}>
              <h2 style={{ margin: 0 }}>Área 2: Renderização Visual</h2>
              <p>(Desça o mouse para esta área clara)</p>
              <div
                style={{
                  position: "absolute",
                  top: position.y,
                  left: position.x,
                  width: "40px",
                  height: "40px",
                  backgroundColor: "#e74c3c",
                  borderRadius: "50%",
                  pointerEvents: "none",
                  transform: "translate(-50%, -50%)",
                }}
              />
            </div>
          )}
        />
      </div>
    </div>
  );
}
