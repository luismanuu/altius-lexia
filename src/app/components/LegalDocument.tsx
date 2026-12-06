import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { ReactNode } from "react";
import LegalToc from "./LegalToc";

type Block =
  | { kind: "p"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "list"; ordered: boolean; items: string[][] }
  | { kind: "table"; head: string[]; rows: string[][] };

type Section = { id: string; title: string; blocks: Block[] };

type LegalDoc = { updated: string; intro: Block[]; sections: Section[] };

const cells = (line: string) =>
  line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

const slugify = (title: string) =>
  title
    .replace(/^\d+\.\s*/, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// Parses the subset of Markdown the legal texts in src/content/legal use.
function parseLegalDoc(md: string): LegalDoc {
  const doc: LegalDoc = { updated: "", intro: [], sections: [] };
  let blocks = doc.intro;
  for (const line of md.split("\n")) {
    const last = blocks[blocks.length - 1];
    const updated = line.match(/^\*\*Última actualización:\*\*\s*(.+)$/);
    const item = line.match(/^(\*|\d+\.)\s+(.*)$/);
    if (!line.trim() || line.trim() === "---" || line.startsWith("# ")) continue;
    if (updated) doc.updated = updated[1];
    else if (line.startsWith("## ")) {
      const title = line.slice(3).trim();
      doc.sections.push({ id: slugify(title), title, blocks: [] });
      blocks = doc.sections[doc.sections.length - 1].blocks;
    } else if (line.startsWith("### ")) blocks.push({ kind: "h3", text: line.slice(4).trim() });
    else if (line.startsWith("|")) {
      if (last?.kind !== "table") blocks.push({ kind: "table", head: cells(line), rows: [] });
      else if (!/^\|\s*:?-/.test(line)) last.rows.push(cells(line));
    } else if (item) {
      const ordered = item[1] !== "*";
      if (last?.kind === "list" && last.ordered === ordered) last.items.push([item[2]]);
      else blocks.push({ kind: "list", ordered, items: [[item[2]]] });
    } else if (/^\s+\S/.test(line) && last?.kind === "list") {
      last.items[last.items.length - 1].push(line.trim());
    } else blocks.push({ kind: "p", text: line.trim() });
  }
  return doc;
}

const INLINE = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let at = 0;
  for (const m of text.matchAll(INLINE)) {
    if (m.index > at) out.push(text.slice(at, m.index));
    const key = m.index;
    if (m[1] !== undefined)
      out.push(
        <Link key={key} href={m[2]} className="text-primary underline underline-offset-4 decoration-primary-container/50 hover:decoration-primary-container transition-colors">
          {inline(m[1])}
        </Link>
      );
    else if (m[3] !== undefined) out.push(<strong key={key} className="font-bold text-on-surface">{m[3]}</strong>);
    else if (m[4] !== undefined) out.push(<em key={key}>{m[4]}</em>);
    else out.push(<code key={key} className="font-mono text-[0.85em] text-primary-fixed-dim">{m[5]}</code>);
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

function renderBlock(b: Block, i: number) {
  switch (b.kind) {
    case "p":
      return <p key={i} className="mb-6">{inline(b.text)}</p>;
    case "h3":
      return <h3 key={i} className="text-xl lg:text-2xl font-bold tracking-[-0.01em] leading-snug text-primary mt-10 mb-4">{inline(b.text)}</h3>;
    case "list": {
      const List = b.ordered ? "ol" : "ul";
      return (
        <List key={i} className={`${b.ordered ? "list-decimal" : "list-disc"} pl-6 mb-6 space-y-3 marker:text-primary-container`}>
          {b.items.map((lines, j) => (
            <li key={j} className="pl-1">
              {lines.map((l, k) => (
                <span key={k} className={k ? "block mt-2" : undefined}>{inline(l)}</span>
              ))}
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div key={i} className="overflow-x-auto mb-8">
          <table className="w-full text-left text-base">
            <thead className="hidden md:table-header-group">
              <tr>
                {b.head.map((h, j) => (
                  <th key={j} scope="col" className="font-mono text-xs font-normal text-primary-container align-bottom pb-3 pr-6">{inline(h)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, j) => (
                <tr key={j} className="block md:table-row border-t border-outline-variant/50 py-4 md:py-0 align-top">
                  {r.map((c, k) => (
                    <td
                      key={k}
                      data-label={b.head[k]}
                      className="block md:table-cell py-1 md:py-4 md:pr-6 before:content-[attr(data-label)] before:block before:font-mono before:text-xs before:text-primary-container md:before:content-none"
                    >
                      {inline(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function LegalDocument({ slug, title }: { slug: string; title: string }) {
  const md = fs.readFileSync(path.join(process.cwd(), "src/content/legal", `${slug}.md`), "utf8");
  const doc = parseLegalDoc(md);
  return (
    <div className="bg-surface pt-36 lg:pt-44 pb-24 md:pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[33.33%_1fr] gap-y-10">
        <aside>
          <div className="lg:sticky lg:top-32 lg:pr-12 lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto">
            <p className="font-mono text-[0.8125rem] text-primary-container">
              Última actualización: {doc.updated}
            </p>
            <h1 className="font-instrument italic text-primary text-4xl lg:text-5xl leading-[1.05] tracking-[-0.01em] mt-4 text-balance">
              {title}
            </h1>
            <LegalToc sections={doc.sections.map(({ id, title }) => ({ id, title }))} />
          </div>
        </aside>
        <article className="min-w-0 max-w-[900px] text-on-surface font-light text-[1.0625rem] lg:text-lg leading-[1.7] text-pretty">
          {doc.intro.map(renderBlock)}
          {doc.sections.map((s) => (
            <section key={s.id} className="border-t border-outline-variant/50 mt-12 pt-12">
              <h2 id={s.id} className="scroll-mt-36 text-[1.75rem] lg:text-[2.5rem] font-bold tracking-[-0.02em] leading-[1.1] text-primary mb-8 text-balance">
                {s.title}
              </h2>
              {s.blocks.map(renderBlock)}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
