import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import Toolbar from "./components/Toolbar";

export default function App() {
  return (
    <ThemeProvider>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>React Context API Demo</h2>
        <Toolbar />
      </div>
    </ThemeProvider>
  );
}
