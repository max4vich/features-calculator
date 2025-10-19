import { useState } from "react";

export default function App() {
  const [E, setE] = useState("");
  const [X, setX] = useState("");
  const [C, setC] = useState("");
  const [L, setL] = useState("");
  const [P, setP] = useState("");
  const [mode, setMode] = useState("profit");

  // розрахунок прибутку
  const calcProfit = () => {
    if (!E || !X || !C || !L) return;
    const profit = ((X - E) / E) * L * C;
    setP(profit.toFixed(2));
  };

  // розрахунок потрібного плеча
  const calcLeverage = () => {
    if (!E || !X || !C || !P) return;
    const leverage = P / (((X - E) / E) * C);
    setL(leverage.toFixed(2));
  };

  // розрахунок потрібного капіталу
  const calcCapital = () => {
    if (!E || !X || !L || !P) return;
    const capital = P / (((X - E) / E) * L);
    setC(capital.toFixed(2));
  };

  return (
      <div style={{
        fontFamily: "Arial, sans-serif",
        padding: "2rem",
        maxWidth: "500px",
        margin: "auto"
      }}>
        <h1>📊 Futures Calculator</h1>

        <div style={{ marginBottom: "1rem" }}>
          <label>Ціна входу (E): </label>
          <input value={E} onChange={e => setE(e.target.value)} type="number" />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Ціна виходу (X): </label>
          <input value={X} onChange={e => setX(e.target.value)} type="number" />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Капітал (C): </label>
          <input value={C} onChange={e => setC(e.target.value)} type="number" />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Плече (L): </label>
          <input value={L} onChange={e => setL(e.target.value)} type="number" />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>Прибуток (P): </label>
          <input value={P} onChange={e => setP(e.target.value)} type="number" />
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <select value={mode} onChange={e => setMode(e.target.value)}>
            <option value="profit">🔹 Розрахувати прибуток (P)</option>
            <option value="leverage">🔹 Знайти плече (L)</option>
            <option value="capital">🔹 Знайти капітал (C)</option>
          </select>
        </div>

        {mode === "profit" && <button onClick={calcProfit}>Розрахувати P</button>}
        {mode === "leverage" && <button onClick={calcLeverage}>Розрахувати L</button>}
        {mode === "capital" && <button onClick={calcCapital}>Розрахувати C</button>}

        <h3 style={{ marginTop: "2rem" }}>
          Результат:
          {mode === "profit" && P && <> <b>{P}$ прибутку</b></>}
          {mode === "leverage" && L && <> <b>{L}x плече</b></>}
          {mode === "capital" && C && <> <b>{C}$ капіталу</b></>}
        </h3>
      </div>
  );
}
