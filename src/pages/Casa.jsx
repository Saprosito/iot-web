import { useNavigate } from "react-router-dom";

export default function Casa() {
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

      {/* 🧠 TÍTULO PRINCIPAL */}
      <h1 className="text-4xl text-cyan-400 mb-4">
        🏠 Casas Inteligentes
      </h1>

      {/* ✨ TEXTO DESTACADO */}
      <div className="bg-slate-900 p-6 rounded-xl mb-10 glow">
        <h2 className="text-2xl font-semibold mb-2 text-cyan-300">
          Tu hogar, simplemente más inteligente
        </h2>
        <p className="text-gray-300">
          Disfruta del máximo confort con un hogar que anticipa tus necesidades.
          Controla iluminación, clima y cortinas sin mover un solo dedo.
        </p>
      </div>

      {/* 📸 CONTENIDO CON IMÁGENES */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* 🔹 BLOQUE 1 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/escenacasa.PNG"
            alt="Iluminación inteligente"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
        <a
        href="https://www.lifesmartcolombia.com/?gad_campaignid=1901443095"
        target="_blank"
        rel="noopener noreferrer"
        >
        <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Escenas que definen tu momento
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Crea el ambiente perfecto para leer, ejercitarte o recibir invitados.
            Con un comando de voz, tu casa cambia de personalidad en segundos.
        </p>

        </div>

        {/* 🔹 BLOQUE 2 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/climacasa.PNG"
            alt="Climatización inteligente"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
          <a
        href="https://www.lifesmartcolombia.com/?gad_campaignid=1901443095"
        target="_blank"
        rel="noopener noreferrer"
        >
         <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Clima Perfecto
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Tu aire acondicionado se regula solo según la hora y el clima exterior. También puedes controlarlo desde la aplicación, comandos de voz o que se apague cuando no hay nadie en la habitación.
        </p>
        </div>

        {/* 🔹 BLOQUE 3 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/llavecasa.PNG"
            alt="Cortinas automáticas"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
          <a
        href="https://www.lifesmartcolombia.com/?gad_campaignid=1901443095"
        target="_blank"
        rel="noopener noreferrer"
        >
           <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Olvida que las llaves existen
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Salir a comer, pasear a tu mascota o recibir al personal de servicio ya no es un problema de logística. Con nuestras cerraduras inteligentes, tu huella o tu celular son la entrada.
        </p>
        </div>

      </div>

    </div>
  );
}