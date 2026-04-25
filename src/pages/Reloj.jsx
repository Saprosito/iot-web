import { useNavigate } from "react-router-dom";

export default function Reloj() {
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
        ⌚ Relojes Inteligentes
      </h1>

      {/* 📸 CONTENIDO CON IMÁGENES */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* 🔹 BLOQUE 1 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/apple.PNG"
            alt="Iluminación inteligente"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
        <a
        href="https://www.apple.com/la/apple-watch-series-11/"
        target="_blank"
        rel="noopener noreferrer"
        >
        <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Apple Watch Series 11
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Conoce tu cuerpo como la palma de tu mano.
        </p>

        </div>

        {/* 🔹 BLOQUE 2 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/xiaomi.PNG"
            alt="Climatización inteligente"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
         <a
        href="https://www.mi.com/co/product/xiaomi-watch-5/"
        target="_blank"
        rel="noopener noreferrer"
        >
         <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Xiaomi watch 5
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Inteligente en cada momento
        </p>
        </div>

        {/* 🔹 BLOQUE 3 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/galaxy.PNG"
            alt="Cortinas automáticas"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
          <a
        href="https://www.samsung.com/latin/watches/galaxy-watch/galaxy-watch8-44mm-silver-bluetooth-sm-l330nzsalta/"
        target="_blank"
        rel="noopener noreferrer"
        >
           <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Galaxy Watch 8
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Maximo confort desde que te levantás hasta que te acostás.
        </p>
        </div>

      </div>

    </div>
  );
}