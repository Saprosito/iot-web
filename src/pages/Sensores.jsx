import { useNavigate } from "react-router-dom";

export default function Sensores() {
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
        🌡️ Sensores
      </h1>

      {/* 📸 CONTENIDO CON IMÁGENES */}
      <div className="grid md:grid-cols-3 gap-6">

        {/* 🔹 BLOQUE 1 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/ultrasonicos.PNG"
            alt="Iluminación inteligente"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
        <a
        href="https://www.amazon.com/HC-SR04-distancia-ultras%C3%B3nico-Arduino-paquete/dp/B09PG4HTT1/ref=sr_1_2_sspa?sr=8-2-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1"
        target="_blank"
        rel="noopener noreferrer"
        >
        <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            HC-SR04 Sensor de distancia ultrasónico
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            El sensor ultrasónico es un dispositivo que mide distancias y detecta objetos sin contacto físico, emitiendo ondas de sonido de alta frecuencia (
            comúnmente) y midiendo el tiempo que tarda el eco en regresar.
        </p>

        </div>

        {/* 🔹 BLOQUE 2 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/temp.PNG"
            alt="Climatización inteligente"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
          <a
        href="https://www.amazon.com/HiLetgo-MAX6675-temperatura-Arduino-Termopar/dp/B01HT871SO/ref=sxbs_pa_sp_search_thematic_btf_sspa?cv_ct_cx=temperature%2Bsensors&sbo=RZvfv%2F%2FHxDF%2BO5021pAnSA%3D%3D&sr=1-2-ca246ae1-f8fd-45bd-a732-e67d69554f89-spons&aref=9yMBSIATXb&sp_csd=d2lkZ2V0TmFtZT1zcF9zZWFyY2hfdGhlbWF0aWNfYnRm"
        target="_blank"
        rel="noopener noreferrer"
        >
         <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Sensor de temperatura M6
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Rango de temperatura de funcionamiento: de -20 grados Celsius a 85 grados Celsius
        </p>
        </div>

        {/* 🔹 BLOQUE 3 */}
        <div className="bg-slate-900 rounded-xl p-4">
          <img
            src="/luz.PNG"
            alt="Cortinas automáticas"
            className="rounded-lg mb-4 w-full h-40 object-cover"
          />
          <a
        href="https://www.amazon.com/WWZMDiB-fotorresistencia-Compatible-Arduino-Raspberry/dp/B0BG56NG5S/ref=sr_1_1_sspa?__mk_es_US=%C3%85M%C3%85%C5%BD%C3%95%C3%91&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&psc=1"
        target="_blank"
        rel="noopener noreferrer"
        >
           <h2 className="text-2xl font-semibold mb-2 text-cyan-300 text-glow">
            Sensor de luz 5516
        </h2></a>

        <p className="text-gray-300 leading-relaxed">
            Detectan la intensidad lumínica o presencia de luz (fotorresistencias, sensores infrarrojos).
        </p>
        </div>

      </div>

    </div>
  );
}