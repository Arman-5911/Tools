import React from "react";
import { FaImage, FaRuler, FaQrcode, FaFilePdf, FaTextHeight, FaPalette } from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = ({ activeTool, setActiveTool }) => {
  const tools = [
    { name: "Image", icon: <FaImage /> },
    { name: "Unit", icon: <FaRuler /> },
    { name: "QR", icon: <FaQrcode /> },
    { name: "PDF", icon: <FaFilePdf /> },
    { name: "Text", icon: <FaTextHeight /> },
    { name: "Color", icon: <FaPalette /> },
  ];

  return (
    <aside className="sidebar">
      {tools.map(tool => (
        <div
          key={tool.name}
          className={`tool ${activeTool === tool.name ? "active" : ""}`}
          onClick={() => setActiveTool(tool.name)}
        >
          {tool.icon} <span>{tool.name}</span>
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;
