import React, { useState, useRef } from "react";
import QRCode from "qrcode";

const QRGenerator = () => {
  const [text, setText] = useState("");
  const qrRef = useRef();

  const generateQR = () => {
    if (!text) return;
    QRCode.toCanvas(qrRef.current, text, { width: 200 });
  };

  return (
    <div className="tool-card">
      <h2>QR Code Generator</h2>
      <input
        type="text"
        placeholder="Enter text or URL"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={generateQR}>Generate QR</button>
      <canvas ref={qrRef}></canvas>
    </div>
  );
};

export default QRGenerator;
