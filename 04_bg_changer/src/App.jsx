import { useState } from "react";

function App() {
  const [color, setColor] = useState("white");

  return (
    <div
      className="w-full h-screen flex justify-center items-center px-4"
      style={{ backgroundColor: color }}
    >
      <div className="flex items-center justify-center flex-wrap max-w-3xl w-full bg-[#9d9595db] gap-4 rounded-3xl border border-black p-8 py-4 shadow-lg">
        
        <button
          className="bg-red-600 text-white px-4 py-2 rounded-2xl cursor-pointer hover:opacity-80"
          onClick={() => setColor("red")}
        >
          Red
        </button>

        <button
          className="bg-yellow-500 text-white px-4 py-2 rounded-2xl cursor-pointer hover:opacity-80"
          onClick={() => setColor("yellow")}
        >
          Yellow
        </button>

        <button
          className="bg-green-600 text-white px-4 py-2 rounded-2xl cursor-pointer hover:opacity-80"
          onClick={() => setColor("green")}
        >
          Green
        </button>

        <button
          className="bg-orange-500 text-white px-4 py-2 rounded-2xl cursor-pointer hover:opacity-80"
          onClick={() => setColor("orange")}
        >
          Orange
        </button>

        <button
          className="bg-purple-600 text-white px-4 py-2 rounded-2xl cursor-pointer hover:opacity-80"
          onClick={() => setColor("purple")}
        >
          Purple
        </button>

        <button
          className="bg-pink-500 text-white px-4 py-2 rounded-2xl cursor-pointer hover:opacity-80"
          onClick={() => setColor("pink")}
        >
          Pink
        </button>

        <button
          className="bg-cyan-500 text-white px-4 py-2 rounded-2xl cursor-pointer hover:opacity-80"
          onClick={() => setColor("cyan")}
        >
          Cyan
        </button>

        <button
          className="bg-violet-600 text-white px-4 py-2 rounded-2xl cursor-pointer hover:opacity-80"
          onClick={() => setColor("#7c3aed")}
        >
          Violet
        </button>

      </div>
    </div>
  );
}

export default App;