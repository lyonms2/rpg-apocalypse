"use client";
import { useState } from "react";

export default function Home() {
  const [result, setResult] = useState<any>(null);

  async function roll() {
    const res = await fetch("/api/game", {
      method: "POST",
      body: JSON.stringify({ move: "Act Under Pressure", stat: 1 }),
    });
    setResult(await res.json());
  }

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">RPG Apocalypse Engine</h1>
      <button onClick={roll} className="bg-blue-600 text-white p-2 rounded">
        Rolar Move
      </button>

      {result && (
        <pre className="mt-4 bg-gray-900 text-white p-4 rounded">
{JSON.stringify(result, null, 2)}
        </pre>
      )}
    </main>
  );
}
