"use client";

import { useState } from "react";
import { ArrowRight, Check, Instagram, MapPin, MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";

const datos = [
  { icon: MessageCircle, titulo: "WhatsApp", texto: "343 300 5942", href: "https://wa.me/5493433005942" },
  { icon: Instagram, titulo: "Instagram", texto: "@quedeverde.pna", href: "https://www.instagram.com/quedeverde.pna/" },
  {
    icon: MapPin,
    titulo: "Showroom",
    texto: "Buenos Aires 260, Paraná",
    href: "https://www.google.com/maps/search/?api=1&query=Buenos%20Aires%20260%2C%20Paran%C3%A1%2C%20Entre%20R%C3%ADos",
  },
];

const campo =
  "w-full rounded-md border border-linea bg-panel px-4 py-3 text-sm text-beige placeholder:text-muted-foreground outline-none transition-colors focus:border-salvia";

export function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "", type: "cliente" });
  const [estado, setEstado] = useState<"idle" | "enviando" | "enviado" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEstado("enviando");
    emailjs
      .send(
        "service_zw5sudt",
        "template_864uopk",
        { name: formState.name, email: formState.email, type: formState.type, message: formState.message },
        "gBgx7V1bFvZfAmAXP"
      )
      .then(() => {
        setEstado("enviado");
        setFormState({ name: "", email: "", message: "", type: "cliente" });
        setTimeout(() => setEstado("idle"), 4000);
      })
      .catch((error) => {
        console.error("Error completo:", error);
        setEstado("error");
      });
  };

  return (
    <section id="contacto" className="border-b border-linea">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12">
        {/* IZQUIERDA */}
        <div className="px-4 py-14 md:px-8 lg:col-span-5 lg:border-r lg:border-linea lg:py-20">
          <p className="rotulo mb-6">Contacto</p>
          <h2 className="font-display text-7xl leading-[0.85] text-beige md:text-8xl">
            Charlemos
            <br />
            <span className="text-salvia">un mate</span>
          </h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            Consultas, pedidos por mayor o grabados personalizados. Te respondemos lo antes posible.
          </p>

          <ul className="mt-10 border-t border-linea">
            {datos.map((d) => (
              <li key={d.titulo} className="border-b border-linea">
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-panel-2 text-salvia">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="rotulo block">{d.titulo}</span>
                    <span className="text-beige">{d.texto}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-beige" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* FORMULARIO */}
        <div className="border-t border-linea px-4 py-14 md:px-8 lg:col-span-7 lg:border-t-0 lg:px-14 lg:py-20">
          <p className="rotulo mb-6">Envianos un mensaje</p>
          <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-2">
            <div className="flex gap-2 md:col-span-2">
              {[
                { v: "cliente", t: "Soy cliente" },
                { v: "proveedor", t: "Soy proveedor" },
              ].map((o) => (
                <button
                  type="button"
                  key={o.v}
                  onClick={() => setFormState({ ...formState, type: o.v })}
                  className={`h-10 rounded-md border px-4 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    formState.type === o.v
                      ? "border-salvia bg-salvia text-tinta"
                      : "border-linea text-muted-foreground hover:text-beige"
                  }`}
                >
                  {o.t}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Nombre"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              className={campo}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              className={campo}
              required
            />
            <textarea
              placeholder="Mensaje"
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              className={`${campo} md:col-span-2`}
              rows={6}
              required
            />
            <div className="flex flex-wrap items-center gap-4 md:col-span-2">
              <button
                disabled={estado === "enviando"}
                className="flex h-12 items-center gap-3 rounded-md bg-beige px-6 text-[13px] font-semibold uppercase tracking-[0.14em] text-tinta transition-opacity hover:opacity-90 disabled:opacity-60"
              >
                {estado === "enviado" ? (
                  <>
                    <Check className="h-4 w-4" /> Enviado
                  </>
                ) : (
                  <>
                    {estado === "enviando" ? "Enviando…" : "Enviar mensaje"} <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
              {estado === "enviado" && <p className="text-sm text-salvia">¡Gracias! Te respondemos pronto.</p>}
              {estado === "error" && (
                <p className="text-sm text-beige/80">
                  No se pudo enviar.{" "}
                  <a
                    href={`https://wa.me/5493433005942?text=${encodeURIComponent(
                      `Hola! Soy ${formState.name || "..."}. ${formState.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-salvia underline underline-offset-4"
                  >
                    Mandalo por WhatsApp
                  </a>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
