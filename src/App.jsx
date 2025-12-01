import { useState } from "react";

export default function App() {
  const [h, setH] = useState("");
  const [w, setW] = useState("");
  const [bmi, setBmi] = useState("");

  const calc = () => {
    if (!h || !w) return;
    setBmi((w / (h / 100) ** 2).toFixed(1));
  };

  return (
    <div>
      <h1>BMI</h1>

      <input
        type="number"
        placeholder="Height cm"
        value={h}
        onChange={(e) => setH(e.target.value)}
      />

      <input
        type="number"
        placeholder="Weight kg"
        value={w}
        onChange={(e) => setW(e.target.value)}
      />

      <button onClick={calc}>Calculate</button>

      <h2>BMI: {bmi}</h2>
    </div>
  );
}
