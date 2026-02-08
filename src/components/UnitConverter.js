import React, { useState } from "react";

const UnitConverter = () => {
  const [value, setValue] = useState("");
  const [type, setType] = useState("kg-lbs");
  const [result, setResult] = useState("");

  const convert = () => {
    const val = parseFloat(value);
    if (isNaN(val)) return;
    let res = "";
    switch (type) {
      case "kg-lbs": res = (val * 2.20462).toFixed(2) + " lbs"; break;
      case "lbs-kg": res = (val / 2.20462).toFixed(2) + " kg"; break;
      case "m-ft": res = (val * 3.28084).toFixed(2) + " ft"; break;
      case "ft-m": res = (val / 3.28084).toFixed(2) + " m"; break;
    }
    setResult(res);
  };

  return (
    <div className="tool-card">
      <h2>Unit Converter</h2>
      <input
        type="number"
        placeholder="Enter value"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="kg-lbs">Kilograms → Pounds</option>
        <option value="lbs-kg">Pounds → Kilograms</option>
        <option value="m-ft">Meters → Feet</option>
        <option value="ft-m">Feet → Meters</option>
      </select>
      <button onClick={convert}>Convert</button>
      {result && <p>Result: {result}</p>}
    </div>
  );
};

export default UnitConverter;
