import React, { useState } from "react";

const ColorCodeTools = () => {
  const [hex, setHex] = useState("");
  const [rgb, setRgb] = useState("");
  const [text, setText] = useState("");
  const [encoded, setEncoded] = useState("");

  const hexToRgb = () => {
    const h = hex.replace("#", "");
    if (h.length !== 6) return;
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    setRgb(`rgb(${r}, ${g}, ${b})`);
  };

  const encodeBase64 = () => {
    setEncoded(btoa(text));
  };

  const decodeBase64 = () => {
    setEncoded(atob(text));
  };

  return (
    <div className="tool-card">
      <h2>Color & Code Tools</h2>
      <input
        type="text"
        placeholder="#RRGGBB"
        value={hex}
        onChange={(e) => setHex(e.target.value)}
      />
      <button onClick={hexToRgb}>HEX → RGB</button>
      {rgb && <p>{rgb}</p>}

      <textarea
        rows="3"
        placeholder="Text for Base64"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="button-group">
        <button onClick={encodeBase64}>Encode Base64</button>
        <button onClick={decodeBase64}>Decode Base64</button>
      </div>
      {encoded && <p>Result: {encoded}</p>}
    </div>
  );
};

export default ColorCodeTools;
