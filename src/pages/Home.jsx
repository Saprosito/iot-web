import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const ejemplos = [
    { icon: "🏠", title: "Casas inteligentes", ruta: "/casa" },
    { icon: "⌚", title: "Relojes inteligentes", ruta: "/reloj" },
    { icon: "🚗", title: "Autos conectados", ruta: "/autos" },
    { icon: "🌡️", title: "Sensores", ruta: "/sensores" },
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen p-10">
      <h1 className="text-4xl mb-8 text-cyan-400">
        Ejemplos IoT
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {ejemplos.map((item, i) => (
          <button
            key={i}
            onClick={() => navigate(item.ruta)}
            className="bg-slate-900 p-6 rounded-2xl text-left hover:scale-105 hover:bg-slate-800 transition"
          >
            <div className="text-3xl mb-2">{item.icon}</div>
            <h3 className="text-lg font-semibold">{item.title}</h3>
          </button>
        ))}
      </div>
    </div>
  );
}