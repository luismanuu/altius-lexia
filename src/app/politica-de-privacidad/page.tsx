import type { Metadata } from "next";
import LegalDocument from "../components/LegalDocument";

export const metadata: Metadata = {
  title: "Política de Privacidad — Altius Lexia",
  description:
    "Cómo Altius Lexia recopila, usa, conserva y protege tus datos personales, y cómo ejercer tus derechos conforme a la LOPDP del Ecuador.",
};

export default function PrivacidadPage() {
  return <LegalDocument slug="politica-de-privacidad" title="Política de Privacidad y Protección de Datos Personales" />;
}
