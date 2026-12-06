import Image from "next/image";
import Link from "next/link";

const legalLinks = [
  { href: "/politica-de-privacidad", label: "Política de Privacidad" },
  { href: "/politica-de-cookies", label: "Política de Cookies" },
  { href: "/terminos-y-condiciones", label: "Términos y Condiciones" },
];

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full px-6 md:px-12 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-center md:justify-between items-center gap-8">
        <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
          <Image
            src="/images/logo.webp"
            alt="Altius Lexia"
            width={994}
            height={1023}
            className="h-10 md:h-12 w-auto max-w-[120px] object-contain"
          />
          <p className="text-sm font-outfit text-body-muted">
            &copy; {new Date().getFullYear()} Altius Lexia. Sistemas Legales Arquitectónicos.
          </p>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap justify-center md:justify-end gap-x-8">
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 font-mono text-xs text-body-muted hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
