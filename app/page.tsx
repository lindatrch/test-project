"use client"; // Obligatori si fas servir botons i estats de React

import { useState } from "react";

export default function Home() {
  // Lògica JavaScript: Creem una variable que canvia
  const [comptador, setComptador] = useState(0);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-orange-500-500 to-purple-600 p-6 text-white">
      
      <div className="bg-white/20 backdrop-blur-md p-10 rounded-3xl shadow-2xl text-center border border-white/30">
        <h1 className="text-4xl font-extrabold mb-4 drop-shadow-md">
          🚀 Prova Hackathon
        </h1>
        
        <p className="text-xl mb-8 opacity-90">
          Si veus això, el teu entorn està configurat!
        </p>

        <div className="text-6xl font-mono font-bold mb-8">
          {comptador}
        </div>

        <div className="flex gap-4 justify-center">
          <button 
            onClick={() => setComptador(comptador - 1)}
            className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-xl font-bold transition-all active:scale-95"
          >
            Restar
          </button>
          
          <button 
            onClick={() => setComptador(comptador + 1)}
            className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-xl font-bold transition-all active:scale-95"
          >
            Sumar
          </button>
        </div>
      </div>

    </main>
  );
}