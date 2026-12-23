"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, X } from "lucide-react";

const productCategories = [
  "Mates", "Bombillas", "Materas", "Vasos", "Yerberas", "Termos", "Accesorios"
];

const empresaLinks = [
  { label: "Nosotros", section: "nosotros" },
  { label: "Contacto", section: "contacto" },
  { label: "Trabaja con nosotros", section: "contacto" },
];

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/quedeverde.pna", label: "Instagram" },
];

export function Footer() {
  const [openModal, setOpenModal] = useState<null | "terminos" | "politicas" | "devoluciones">(null);

  // Bloquear scroll del body cuando el modal está abierto
  useEffect(() => {
    if (openModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [openModal]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const goToCategory = (cat: string) => {
    // 1. Disparar evento custom para que la sección productos cambie de categoría
    window.dispatchEvent(new CustomEvent("setProductCategory", { detail: cat }));
    // 2. Scroll a la sección productos
    setTimeout(() => {
      document.getElementById("productos")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  return (
    <>
      <footer className="bg-tinta pt-16 pb-8">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-12 grid gap-10 md:grid-cols-2 lg:grid-cols-5">

            {/* LOGO */}
            <div className="lg:col-span-2">
              <Link href="/" className="mb-4 inline-block">
                <Image
                  src="/images/qv-logo-claro.png"
                  alt="Quedé Verde"
                  width={200}
                  height={120}
                  className="h-20 w-auto"
                />
              </Link>
              <p className="mb-6 max-w-sm text-sm text-muted-foreground">
                Quedé Verde es el showroom de mates que vino a traerte
                tradición, calidad y buenos momentos.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-linea text-muted-foreground transition-colors hover:border-salvia hover:text-beige"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
              </div>
            </div>

            {/* PRODUCTOS */}
            <div>
              <h4 className="rotulo mb-5">Productos</h4>
              <ul className="space-y-2">
                {productCategories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => goToCategory(cat)}
                      className="cursor-pointer text-sm text-beige/80 transition-colors hover:text-beige"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* EMPRESA */}
            <div>
              <h4 className="rotulo mb-5">Empresa</h4>
              <ul className="space-y-2">
                {empresaLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => scrollToSection(link.section)}
                      className="cursor-pointer text-sm text-beige/80 transition-colors hover:text-beige"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* LEGAL */}
            <div>
              <h4 className="rotulo mb-5">Legal</h4>
              <ul className="space-y-2">
                {(["terminos", "politicas", "devoluciones"] as const).map((key) => (
                  <li key={key}>
                    <button
                      onClick={() => setOpenModal(key)}
                      className="cursor-pointer text-sm text-beige/80 transition-colors hover:text-beige"
                    >
                      {key === "terminos" && "Términos y condiciones"}
                      {key === "politicas" && "Política de privacidad"}
                      {key === "devoluciones" && "Devoluciones"}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="flex flex-col justify-between gap-2 border-t border-linea pt-6 text-xs uppercase tracking-[0.14em] text-muted-foreground md:flex-row">
            <p>© {new Date().getFullYear()} Quedé Verde</p>
            <p>Hecho en Argentina 🇦🇷</p>
          </div>
        </div>
      </footer>

      {/* MODAL LEGAL */}
      {openModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center"
          onClick={(e) => { if (e.target === e.currentTarget) setOpenModal(null); }}
        >
          <div className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-linea bg-panel">

            {/* HEADER del modal */}
            <div className="flex shrink-0 items-center justify-between border-b border-linea px-6 py-4">
              <h2 className="font-display text-2xl text-beige">
                {openModal === "terminos" && "Términos y condiciones"}
                {openModal === "politicas" && "Política de privacidad"}
                {openModal === "devoluciones" && "Cambios y Devoluciones"}
              </h2>
              <button
                onClick={() => setOpenModal(null)}
                className="flex h-8 w-8 items-center justify-center rounded-md border border-linea text-muted-foreground transition-colors hover:text-beige"
                aria-label="Cerrar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* BODY scrolleable */}
            <div className="space-y-4 overflow-y-auto px-6 py-6 text-sm leading-relaxed text-muted-foreground">

              {openModal === "terminos" && (
                <>
                  <p>
                    Al utilizar este sitio, aceptás nuestras condiciones de uso. Los productos ofrecidos
                    están sujetos a disponibilidad y pueden variar sin previo aviso.
                  </p>
                  <p>
                    Quedé Verde se reserva el derecho de modificar precios, descripciones y disponibilidad
                    de productos en cualquier momento.
                  </p>
                </>
              )}

              {openModal === "politicas" && (
                <>
                  <p>
                    Tu información personal es utilizada únicamente para procesar pedidos y mejorar
                    tu experiencia. No compartimos datos con terceros.
                  </p>
                  <p>
                    Los datos recopilados (nombre, dirección, contacto) se almacenan de forma segura
                    y solo se usan para gestionar tu compra.
                  </p>
                </>
              )}

              {openModal === "devoluciones" && (
                <div className="space-y-5">
                  <p>
                    En Quedé Verde nos esforzamos por ofrecerte productos de la mejor calidad.
                    Sin embargo, entendemos que pueden surgir inconvenientes.
                  </p>

                  {[
                    {
                      title: "1. Control al Recibir el Producto",
                      text: "Es responsabilidad del cliente revisar el estado del producto al momento de recibirlo. Cualquier reclamo por daño externo debe realizarse en el momento de la entrega."
                    },
                    {
                      title: "2. Mates",
                      text: "Cambio solo por fallas de fábrica comprobables, sin uso previo del producto."
                    },
                    {
                      title: "3. Termos",
                      text: "No tienen devolución por razones de higiene."
                    },
                    {
                      title: "4. Accesorios eléctricos",
                      text: "Garantía únicamente por fallas de fabricación dentro de las 48hs de recibido el producto."
                    },
                    {
                      title: "5. Otros accesorios",
                      text: "Cambio solo por defectos de fabricación comprobables."
                    },
                  ].map(({ title, text }) => (
                    <div key={title} className="rounded-md border border-linea bg-panel-2 px-4 py-3">
                      <p className="mb-1 font-semibold text-beige">{title}</p>
                      <p>{text}</p>
                    </div>
                  ))}

                  <p className="pt-2 text-xs text-muted-foreground">
                    * Es necesario presentar comprobante de compra. Los costos de envío no están
                    cubiertos salvo en casos de falla de fábrica.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}