"use client";

const palabras = ["Mates", "Bombillas", "Materas", "Termos", "Yerberas", "Grabado láser", "Paraná · Entre Ríos"];

/** Cinta de texto recta, sin inclinación ni sombras. */
export const Marquee = () => {
  const fila = [...palabras, ...palabras];
  return (
    <div className="overflow-hidden border-b border-linea bg-tinta py-5" aria-hidden>
      <style>{`
        @keyframes cinta { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .cinta { animation: cinta 40s linear infinite; }
      `}</style>
      <div className="cinta flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <div key={k} className="flex">
            {fila.map((p, i) => (
              <span key={`${k}-${i}`} className="flex items-center font-display text-4xl text-beige/90 md:text-5xl">
                <span className="px-8">{p}</span>
                <span className="h-2 w-2 rounded-sm bg-salvia" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
