import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

// IMPORTA TUS PÁGINAS
import Casa from "./pages/Casa";
import Reloj from "./pages/Reloj";
import Autos from "./pages/Autos";
import Sensores from "./pages/Sensores";

// 🔌 COMPONENTE SENSOR (conectado a tu API)
function Sensor() {
  const [distancia, setDistancia] = useState("...");

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        const res = await fetch("https://iot-api-mywo.onrender.com/distancia");
        const data = await res.json();
        setDistancia(data.distancia);
      } catch (error) {
        console.error("Error conectando con API:", error);
        setDistancia("Error");
      }
    };

    const interval = setInterval(obtenerDatos, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <h3 className="text-4xl font-bold mt-2 text-cyan-300">
        {distancia} cm
      </h3>

      <p className="text-gray-400 mt-2">
        {distancia === "Error"
          ? "❌ Sin conexión"
          : distancia < 10
          ? "⚠️ Objeto muy cerca"
          : "✅ Todo normal"}
      </p>
    </>
  );
}

// 🔹 HOME (tu diseño original mejorado)
function Home() {
  const navigate = useNavigate();

  const ejemplos = [
    {
      icon: "🏠",
      title: "Casas inteligentes",
      desc: "Luces, cámaras y asistentes conectados",
      ruta: "/casa",
    },
    {
      icon: "⌚",
      title: "Relojes inteligentes",
      desc: "Monitorean salud y actividad",
      ruta: "/reloj",
    },
    {
      icon: "🚗",
      title: "Autos conectados",
      desc: "GPS, sensores y control remoto",
      ruta: "/autos",
    },
    {
      icon: "🌡️",
      title: "Sensores",
      desc: "Temperatura, distancia y más",
      ruta: "/sensores",
    },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* 🌌 Fondo visual */}
      <div className="background-effect"></div>

      {/* 🔵 HERO */}
      <section className="text-center py-12 md:py-16 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-800">
        <div className="flex items-center justify-center gap-3 mb-3">
          <img
            src="/logo.png"
            alt="IoT Logo"
            className="w-10 h-10 md:w-12 md:h-12"
          />
          <h1 className="text-3xl md:text-5xl font-bold text-glow">
            Internet de las Cosas
          </h1>
        </div>

        <p className="text-sm md:text-lg opacity-90">
          Conectando el mundo físico con el digital en tiempo real
        </p>
      </section>

      {/* 🧠 QUE ES */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold mb-4 text-cyan-400">
          ¿Qué es el IoT?
        </h2>
        <p className="text-gray-300">
          El Internet de las Cosas (IoT) permite que objetos físicos como sensores,
          dispositivos y máquinas se conecten a internet para recolectar y compartir datos.
        </p>
      </section>

      {/* 📱 EJEMPLOS */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold mb-8 text-cyan-400">
          Ejemplos en la vida diaria
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ejemplos.map((item, i) => (
            <button
              key={i}
              onClick={() => navigate(item.ruta)}
              className="bg-slate-900 p-6 rounded-2xl text-left hover:scale-105 hover:bg-slate-800 transition duration-300 glow"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* ⚙️ COMO FUNCIONA */}
      <section className="max-w-5xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold mb-4 text-cyan-400">
          ¿Cómo funciona?
        </h2>
        <p className="text-gray-300">
          Los sensores recolectan datos, los envían a internet mediante dispositivos conectados
          y luego estos datos se visualizan en aplicaciones o páginas web en tiempo real.
        </p>
      </section>

      {/* 🚀 PROYECTO */}
      <section className="max-w-5xl mx-auto px-6 py-12 text-center">
        <h2 className="text-3xl font-semibold mb-6 text-cyan-400">
          Proyecto en vivo
        </h2>

        <div className="bg-slate-900 p-10 rounded-2xl shadow-xl glow">
          <p className="text-gray-400">Distancia medida:</p>
          
          {/* 🔌 SENSOR EN VIVO */}
          <Sensor />

        </div>
      </section>

      {/* 🧾 FOOTER */}
      <footer className="text-center py-6 bg-black text-gray-500">
        Exposición IOT - 2026
      </footer>

    </div>
  );
}

// 🔹 APP PRINCIPAL CON RUTAS
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/casa" element={<Casa />} />
      <Route path="/reloj" element={<Reloj />} />
      <Route path="/autos" element={<Autos />} />
      <Route path="/sensores" element={<Sensores />} />
    </Routes>
  );
}