import React, { useState } from "react";

const TextTools = () => {
  const [text, setText] = useState("");
  const [result, setResult] = useState("");

  const toUpper = () => setResult(text.toUpperCase());
  const toLower = () => setResult(text.toLowerCase());
  const toTitle = () =>
    setResult(
      text
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(" ")
    );
  const removeSpaces = () => setResult(text.replace(/\s+/g, " ").trim());

  return (
    <div className="tool-card">
      <h2>Text Tools</h2>
      <textarea
        rows="4"
        placeholder="Enter text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="button-group">
        <button onClick={toUpper}>UPPERCASE</button>
        <button onClick={toLower}>lowercase</button>
        <button onClick={toTitle}>Title Case</button>
        <button onClick={removeSpaces}>Remove Extra Spaces</button>
      </div>
      {result && <p>Result: {result}</p>}
    </div>
  );
};

export default TextTools;
