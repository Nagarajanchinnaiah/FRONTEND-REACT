import React, { useState } from "react";
import "./Converter.css";

export default function Converter() {
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("bytes");
  const [results, setResults] = useState({});

  const units = {
    bytes: 1,
    kb: 1024,
    mb: 1024 ** 2,
    gb: 1024 ** 3,
    tb: 1024 ** 4,
  };

  const convert = () => {
    if (value === "" || isNaN(value)) return;
    const bytes = value * units[unit];
    const newResults = {};
    for (let key in units) {
      newResults[key] = bytes / units[key];
    }
    setResults(newResults);
  };

  return (
    <div className="converter-container">
      <h1>Data Storage Converter</h1>

      <div className="input-section">
        <input
          type="number"
          placeholder="Enter value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="bytes">Bytes</option>
          <option value="kb">KB</option>
          <option value="mb">MB</option>
          <option value="gb">GB</option>
          <option value="tb">TB</option>
        </select>
        <button onClick={convert}>Convert</button>
      </div>

      {Object.keys(results).length > 0 && (
        <div className="results">
          <h2>Converted Values:</h2>
          <ul>
            <li>Bytes: {results.bytes}</li>
            <li>KB: {results.kb}</li>
            <li>MB: {results.mb}</li>
            <li>GB: {results.gb}</li>
            <li>TB: {results.tb}</li>
          </ul>
        </div>
      )}
    </div>
  );
}
