import type { Metadata } from "next";
import LegalDocument from "../components/LegalDocument";

export const metadata: Metadata = {
  title: "Política de Cookies — Altius Lexia",
  description:
    "Qué cookies y tecnologías similares usa el sitio web de Altius Lexia, con qué finalidad y cómo gestionar tu consentimiento, conforme a la LOPDP del Ecuador.",
};

export default function CookiesPage() {
  return <LegalDocument slug="politica-de-cookies" title="Política de Cookies" />;
}
