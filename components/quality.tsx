"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Quality() {
  return (
    <section id="nosotros" className="border-b border-linea">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/5] lg:col-span-5 lg:aspect-auto lg:border-r lg:border-linea"
        >
          <Image src="/images/cebandomate.png" alt="Cebando un mate" fill className="object-cover" sizes="(max-width:1024px) 100vw, 42vw" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="px-4 py-14 md:px-8 lg:col-span-7 lg:px-14 lg:py-20"
        >
          <p className="rotulo mb-6">Nosotros</p>
          <h2 className="font-display text-7xl leading-[0.85] text-beige md:text-9xl">
            Quedé <span className="text-salvia">Verde</span>
          </h2>

          <div className="mt-10 grid gap-6 text-[15px] leading-relaxed text-muted-foreground md:grid-cols-2 md:gap-10">
            <div className="space-y-4">
              <p>
                Quedé Verde nació en un momento bastante especial de nuestras vidas. Con la llegada de Tomi, buscamos
                una forma de generar ingresos sin dejar de estar presentes en casa, y ahí fue cuando apareció esta idea.
              </p>
              <p>
                No somos una gran empresa ni queremos parecerlo. Somos una familia que, como cualquier otra, se junta
                con amigos, se ríe, charla de todo un poco… y siempre, pero siempre, hay un mate de por medio.
              </p>
            </div>
            <div className="space-y-4">
              <p>
                Porque el mate no es solo una bebida. Es el que está cuando arrancás el día medio dormido, el que te
                acompaña laburando solo, o el que se vuelve uno más cuando estás con gente. Es el que rompe el hielo
                con un “che, ¿querés un mate?”, el que escucha cuando estás contento o cuando venís medio cruzado.
              </p>
              <p>
                Tiene su propio idioma también… si está “lavado”, si alguien dice “gracias” y sabés que ya no quiere
                más, o ese clásico “uh, qué sopa esto”.
              </p>
              <p>
                En nuestro caso, tomamos mate todos los días. Invierno, verano, da lo mismo. Es parte de nuestra rutina,
                de nuestra forma de compartir. Por eso arrancamos con Quedé Verde: para acercarte cosas que usamos
                nosotros, que nos gustan y que forman parte de ese ritual tan nuestro.
              </p>
            </div>
          </div>

          <p className="mt-12 border-t border-linea pt-6 font-display text-4xl text-beige md:text-5xl">
            ¡Tan argentino!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
