import CubeRotate from "./cubeRotate";
import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="app-noise" />
      <CubeRotate />

      <section className="hud-card" aria-label="Scene info">
        <h1>Textured Cube</h1>
        <p className="hud-copy">
          A textured cube with a gentle hover, textured drift, and a clean ambient
          look.
        </p>
        <p className="hud-note">Tap or click the scene to pause and resume.</p>
      </section>
    </div>
  );
}

export default App;