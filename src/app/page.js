"use client";

import { useState } from "react";

export default function Home() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [history, setHistory] = useState([]);

  const handlePress = (val) => {
    if (val === "C") {
      setExpression("");
      setResult("0");
      return;
    }

    if (val === "DEL") {
      setExpression((prev) => prev.slice(0, -1));
      return;
    }

    if (val === "=") {
      if (!expression.trim()) return;
      try {
        // Safely evaluate arithmetic expressions
        const sanitized = expression.replace(/×/g, "*").replace(/÷/g, "/");
        if (!/^[0-9+\-*/.%()\s]+$/.test(sanitized)) {
          setResult("Error");
          return;
        }
        const evalResult = Function(`"use strict"; return (${sanitized})`)();
        if (!Number.isFinite(evalResult)) {
          setResult("Cannot divide by 0");
        } else {
          const formatted = Number(evalResult.toFixed(8)).toString();
          setResult(formatted);
          setHistory((prev) => [`${expression} = ${formatted}`, ...prev].slice(0, 5));
        }
      } catch {
        setResult("Error");
      }
      return;
    }

    setExpression((prev) => prev + val);
  };

  const buttons = [
    { label: "C", type: "clear" },
    { label: "DEL", type: "action" },
    { label: "%", type: "operator" },
    { label: "÷", type: "operator" },
    { label: "7", type: "num" },
    { label: "8", type: "num" },
    { label: "9", type: "num" },
    { label: "×", type: "operator" },
    { label: "4", type: "num" },
    { label: "5", type: "num" },
    { label: "6", type: "num" },
    { label: "-", type: "operator" },
    { label: "1", type: "num" },
    { label: "2", type: "num" },
    { label: "3", type: "num" },
    { label: "+", type: "operator" },
    { label: "0", type: "num", span: true },
    { label: ".", type: "num" },
    { label: "=", type: "equals" },
  ];

  const getBtnClass = (btn) => {
    const base = "h-14 rounded-xl text-lg font-semibold transition-all duration-150 active:scale-95 flex items-center justify-center";
    if (btn.type === "clear") return `${base} bg-rose-500/20 text-rose-400 hover:bg-rose-500/30`;
    if (btn.type === "action") return `${base} bg-amber-500/20 text-amber-400 hover:bg-amber-500/30`;
    if (btn.type === "operator") return `${base} bg-indigo-500/20 text-indigo-300 hover:bg-indigo-500/30`;
    if (btn.type === "equals") return `${base} bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/30`;
    return `${base} bg-slate-700/60 text-slate-100 hover:bg-slate-600/80`;
  };

  return (
    <main className="w-full max-w-md mx-auto">
      <div className="bg-slate-900/90 border border-slate-700/70 rounded-3xl p-6 shadow-2xl backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-bold tracking-tight text-slate-100">
            Smart Calculator
          </h1>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
            Next.js + Vercel
          </span>
        </div>

        {/* Display */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 mb-5 text-right min-h-[104px] flex flex-col justify-end">
          <div className="text-slate-400 text-sm h-6 overflow-x-auto whitespace-nowrap">
            {expression || " "}
          </div>
          <div className="text-3xl font-bold text-white tracking-wide overflow-x-auto whitespace-nowrap mt-1">
            {result}
          </div>
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn) => (
            <button
              key={btn.label}
              onClick={() => handlePress(btn.label)}
              className={`${getBtnClass(btn)} ${btn.span ? "col-span-2" : ""}`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* History */}
        {history.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Recent History
              </span>
              <button
                onClick={() => setHistory([])}
                className="text-xs text-slate-500 hover:text-rose-400 transition-colors"
              >
                Clear
              </button>
            </div>
            <ul className="space-y-1">
              {history.map((item, idx) => (
                <li
                  key={idx}
                  className="text-xs text-slate-300 bg-slate-800/50 rounded-lg px-3 py-1.5 text-right font-mono"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <footer className="mt-5 text-center text-xs text-slate-500">
          Built by Zain Javed &bull; SP24-BCS-098
        </footer>
      </div>
    </main>
  );
}
