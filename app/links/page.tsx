import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BookOpen, Instagram, MapPin, MessageCircle, ShoppingBag } from "lucide-react";

export const metadata: Metadata = {
  title: "Quedé Verde | Links",
  description: "Tienda online, catálogo, WhatsApp, Instagram y ubicación de Quedé Verde.",
};

const WHATSAPP =
  "https://wa.me/5493433005942?text=Hola!%20Me%20interesan%20sus%20productos%20%F0%9F%A7%89";
const INSTAGRAM = "https://www.instagram.com/quedeverde.pna/";
const DIRECCION = "Buenos Aires 260, Paraná, Entre Ríos";
const MAPA = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION)}`;
const CATALOGO = "/catalogo/catalogo-quede-verde.pdf";

export default function LinksPage() {
  return (
    <main
      className="flex min-h-screen flex-col items-center px-4 py-8 font-sans"
      style={{ background: "#0b1814" }}
    >
      <div className="flex w-full max-w-sm flex-col gap-3">
        {/* Cabecera */}
        <section
          className="rounded-lg px-5 pb-6 pt-5 text-center"
          style={{ background: "#10211b", border: "1px solid #213a30" }}
        >
          <img
            src="/images/qv-logo-claro.png"
            alt="Quedé Verde"
            className="mx-auto mb-3 h-32 object-contain"
          />
          <p
            className="text-[10px] font-light uppercase tracking-[3px]"
            style={{ color: "#8bab9c" }}
          >
            Showroom de mates
          </p>
        </section>

        {/* Links */}
        <section className="flex flex-col gap-2.5">
          <LinkCard href="/" icon={<ShoppingBag />} title="Tienda online" subtitle="quedeverde.shop" />
          <LinkCard
            href={CATALOGO}
            icon={<BookOpen />}
            title="Catálogo"
            subtitle="Diciembre 2026 · con precios"
            badge="Nuevo"
            destacado
            externo
          />
          <LinkCard href={WHATSAPP} icon={<MessageCircle />} title="WhatsApp" subtitle="343 300 5942" externo />
          <LinkCard href={INSTAGRAM} icon={<Instagram />} title="Instagram" subtitle="@quedeverde.pna" externo />
          <LinkCard href={MAPA} icon={<MapPin />} title="Ubicación" subtitle={DIRECCION} externo />
        </section>

        <p
          className="mt-4 text-center text-[10px] uppercase tracking-[3px]"
          style={{ color: "#4d7a68" }}
        >
          Página creada por{" "}
          <a
            href="https://www.instagram.com/webi.by.grauberg/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:opacity-80"
            style={{ color: "#ffffff" }}
          >
            Webi<span style={{ color: "#facc15" }}>.</span>
          </a>
        </p>
      </div>
    </main>
  );
}

function LinkCard({
  href,
  icon,
  title,
  subtitle,
  badge,
  destacado,
  externo,
}: {
  href: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  badge?: string;
  destacado?: boolean;
  externo?: boolean;
}) {
  const fondo = destacado ? "#dcceb6" : "#10211b";
  const texto = destacado ? "#0b1814" : "#dcceb6";
  const sub = destacado ? "#275140" : "#8bab9c";
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex items-center gap-4 rounded-lg px-4 py-3.5 transition-transform hover:scale-[1.02] active:scale-[0.98]"
      style={{ background: fondo, border: `1px solid ${destacado ? "#dcceb6" : "#213a30"}` }}
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md [&>svg]:h-5 [&>svg]:w-5"
        style={{
          background: destacado ? "#0b1814" : "#152a22",
          color: "#dcceb6",
        }}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-xl leading-tight tracking-wide" style={{ color: texto }}>
          {title}
        </span>
        <span className="block truncate text-[11px]" style={{ color: sub }}>
          {subtitle}
        </span>
      </span>
      {badge && (
        <span
          className="shrink-0 rounded-sm px-2 py-0.5 text-[9px] font-semibold uppercase tracking-widest"
          style={{ background: "#0b1814", color: "#dcceb6" }}
        >
          {badge}
        </span>
      )}
    </a>
  );
}
