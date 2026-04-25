import { useNavigate } from "react-router-dom";

export default function Autos() {
  const navigate = useNavigate();

  return (
    <div className="bg-slate-950 text-white min-h-screen p-6">

      {/* 🔙 BOTÓN VOLVER */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg transition"
      >
        ← Volver
      </button>

      {/* 🧠 TÍTULO */}
      <h1 className="text-4xl text-cyan-400 mb-8">
        🚗 Autos conectados
      </h1>

           {/* 📸 CONTENIDO CON IMÁGENES */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* 🔹 BLOQUE 1 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/modely.PNG"
            alt="Iluminación inteligente"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
        <a
        href="https://www.tesla.com/es_co/modely"
        target="_blank"
        rel="noopener noreferrer"
        >
        <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Model Y Premium
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Rediseñado de punta a punta
            Desde la defensa delantera hasta la luz trasera, el exterior se rediseñó por completo para ser más eficiente y maximizar la autonomía de cada carga. Con la suspensión, los rines y las llantas actualizados, tu viaje será más suave y silencioso.
        </p>

        </div>

        {/* 🔹 BLOQUE 2 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/CYBER.PNG"
            alt="Climatización inteligente"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
          <a
        href="https://www.tesla.com/es_co/cybertruck"
        target="_blank"
        rel="noopener noreferrer"
        >
         <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            CYBERTRUCK
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Hecho para cualquier planeta
            Lo suficientemente duradero y resistente para ir a cualquier parte. Ataca cualquier camino con una suspensión neumática que se adapta electrónicamente, tiene 305 mm de recorrido y 406 mm de altura libre sobre el suelo.
        </p>
        </div>

        {/* 🔹 BLOQUE 3 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/models.PNG"
            alt="Cortinas automáticas"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
          <a
        href="https://www.tesla.com/es_co/models"
        target="_blank"
        rel="noopener noreferrer"
        >
           <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Model S
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            El futuro del manejo es autónomo
Ingresa tu destino y tu Model S gestionará tu trayecto, de principio a fin. La capacidad Full Self-Driving (Supervisado) proporciona funciones avanzadas que ofrecen una guía más activa y conducción asistida bajo tu supervisión activa.
        </p>
        </div>

      </div>

    </div>
  );
}