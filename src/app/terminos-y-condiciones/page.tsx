import type { Metadata } from "next";
import LegalDocument from "../components/LegalDocument";

export const metadata: Metadata = {
  title: "Términos y Condiciones — Altius Lexia",
  description:
    "Condiciones que regulan el acceso y el uso del sitio web de Altius Lexia, su naturaleza informativa y la legislación aplicable.",
};

export default function TerminosPage() {
  return <LegalDocument slug="terminos-y-condiciones" title="Términos y Condiciones de Uso" />;
}
