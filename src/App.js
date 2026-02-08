import React, { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ImageConverter from "./components/ImageConverter";
import UnitConverter from "./components/UnitConverter";
import QRGenerator from "./components/QRGenerator";
import PDFTools from "./components/PDFTools";
import TextTools from "./components/TextTools";
import ColorCodeTools from "./components/ColorCodeTools";

function App() {
  const [activeTool, setActiveTool] = useState("Image");
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`App ${darkMode ? "dark" : ""}`}>
      <Header toggleTheme={toggleTheme} />
      <div className="container">
        <Sidebar activeTool={activeTool} setActiveTool={setActiveTool} />
        <main className="tool-area">
          {activeTool === "Image" && <ImageConverter />}
          {activeTool === "Unit" && <UnitConverter />}
          {activeTool === "QR" && <QRGenerator />}
          {activeTool === "PDF" && <PDFTools />}
          {activeTool === "Text" && <TextTools />}
          {activeTool === "Color" && <ColorCodeTools />}
        </main>
      </div>
    </div>
  );
}

export default App;
