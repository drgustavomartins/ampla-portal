import { Download, FileText } from "lucide-react";

// Materiais para download vinculados a aulas específicas.
// A chave é o título da aula normalizado (minúsculas, sem acentos).
type Material = { label: string; desc: string; href: string; format: string };

const MATERIALS_BY_LESSON: Record<string, Material[]> = {
  "o procedimento e a parte burocratica": [
    {
      label: "Kit de Documentação Clínica",
      desc: "Ficha de anamnese, ficha de registro do procedimento, 16 termos de consentimento (TCLE), contrato de prestação de serviços e orientações pós. Versão editável para colocar os dados da sua clínica.",
      href: "/downloads/kit-documentacao-clinica-ampla-facial.docx",
      format: "Word editável",
    },
    {
      label: "Kit de Documentação Clínica (PDF)",
      desc: "Mesma versão, pronta para visualizar e imprimir.",
      href: "/downloads/kit-documentacao-clinica-ampla-facial.pdf",
      format: "PDF",
    },
  ],
};

const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, " ").trim();

export function getLessonMaterials(title?: string | null): Material[] {
  if (!title) return [];
  return MATERIALS_BY_LESSON[normalize(title)] ?? [];
}

export function LessonMaterials({ title }: { title?: string | null }) {
  const items = getLessonMaterials(title);
  if (!items.length) return null;
  return (
    <div
      className="mt-4 rounded-xl p-4"
      style={{ border: "1px solid rgba(212,168,67,0.3)", background: "rgba(212,168,67,0.06)" }}
    >
      <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "#D4A843" }}>
        Materiais da aula
      </p>
      <div className="space-y-2">
        {items.map((m) => (
          <a
            key={m.href}
            href={m.href}
            download
            className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-white/5"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <FileText className="w-5 h-5 shrink-0 mt-0.5" style={{ color: "#D4A843" }} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">{m.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{m.desc}</p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 text-xs font-medium" style={{ color: "#D4A843" }}>
              <Download className="w-4 h-4" />
              {m.format}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
