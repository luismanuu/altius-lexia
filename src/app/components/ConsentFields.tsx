import Link from "next/link";

const checkboxCls = "mt-1 size-5 shrink-0 accent-primary-container [color-scheme:dark] cursor-pointer";
const textCls = "text-sm text-body-muted leading-relaxed";

export function ConsentCheckboxes({ idPrefix }: { idPrefix: string }) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3">
        <input id={`${idPrefix}-privacy`} name="privacy" type="checkbox" required className={checkboxCls} />
        <label htmlFor={`${idPrefix}-privacy`} className={textCls}>
          He leído y acepto la{" "}
          <Link href="/politica-de-privacidad" className="text-primary-container underline underline-offset-4 hover:text-primary">
            Política de Privacidad
          </Link>{" "}
          y autorizo el tratamiento de mis datos personales para gestionar mi consulta.
        </label>
      </div>
      <div className="flex items-start gap-3">
        <input id={`${idPrefix}-newsletter`} name="newsletter" type="checkbox" className={checkboxCls} />
        <label htmlFor={`${idPrefix}-newsletter`} className={textCls}>
          Deseo recibir boletines legales, análisis sobre regulación tecnológica y novedades de Altius Lexia.
        </label>
      </div>
    </div>
  );
}

export function ConsentNotice() {
  return (
    <p className="font-mono text-[11px] text-outline leading-relaxed">
      Información básica: Responsable: Ricardo Molineros Meza. Finalidad: Gestión de consultas y agendamiento.
      Derechos: Puede acceder, rectificar o eliminar sus datos escribiendo a nexus@altiuslexia.com.
    </p>
  );
}
