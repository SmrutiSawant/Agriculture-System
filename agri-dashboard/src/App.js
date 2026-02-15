import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Agriculture Management Dashboard</h1>

      <div className="card-container">
        <div className="card">
          <h2>Flood Prevention System</h2>
          <button onClick={() => window.location.href = "http://localhost:3000"}>
            Open Flood System
          </button>
        </div>

        <div className="card">
          <h2>Crop Recommendation System</h2>
          <button onClick={() => window.location.href = "http://localhost:5000"}>
            Open Crop System
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
