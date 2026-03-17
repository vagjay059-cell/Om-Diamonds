import type { Diamond } from "@/types/diamond";

interface SpecsTableProps {
  diamond: Diamond;
  hideTitle?: boolean;
}

const SPEC_GROUPS = [
  {
    label: "Identity",
    specs: [
      { key: "shape",   label: "Shape" },
      { key: "lab",     label: "Certification Lab" },
      { key: "certificate_number", label: "Certificate #" },
    ],
  },
  {
    label: "4Cs",
    specs: [
      { 
        key: "carat",   
        label: "Carat Weight",   
        computed: (d: Diamond) => {
          const min = (d.carat || 0).toFixed(2);
          const max = d.is_bead && d.carat_max ? ` - ${d.carat_max.toFixed(2)}` : "";
          return `${min}${max} ct`;
        }
      },
      { key: "cut",     label: "Cut Grade" },
      { key: "color",   label: "Color Grade" },
      { key: "clarity", label: "Clarity Grade" },
    ],
  },
  {
    label: "Polish & Symmetry",
    specs: [
      { key: "polish",    label: "Polish" },
      { key: "symmetry",  label: "Symmetry" },
      { key: "fluorescence", label: "Fluorescence" },
    ],
  },
  {
    label: "Proportions",
    specs: [
      { key: "table_pct",    label: "Table %",    format: (v: number) => `${v}%` },
      { key: "depth_pct",    label: "Depth %",    format: (v: number) => `${v}%` },
      { key: "ratio",        label: "L/W Ratio",  format: (v: number) => v.toFixed(2) },
      { 
        key: "measurements", 
        label: "Measurements",
        computed: (d: Diamond) => d.measurements || (d.length && d.width && d.depth ? `${d.length} × ${d.width} × ${d.depth} mm` : null)
      },
      { key: "culet",        label: "Culet" },
    ],
  },
];

export default function SpecsTable({ diamond, hideTitle }: SpecsTableProps) {
  function getVal(key: string, format?: (v: number) => string): string | null {
    const raw = (diamond as unknown as Record<string, unknown>)[key];
    if (raw == null || raw === "" || raw === 0 || raw === "0") return null;
    if (format && typeof raw === "number") return format(raw);
    return String(raw);
  }

  return (
    <div className="flex flex-col gap-6">
      {!hideTitle && <h2 className="font-serif text-2xl font-light text-[var(--color-obsidian)]">Diamond Details</h2>}

      {SPEC_GROUPS.map((group) => {
        const specsToRender = group.specs.map(spec => {
          const val = spec.computed 
            ? spec.computed(diamond) 
            : getVal(spec.key, "format" in spec ? (spec as { format?: (v: number) => string }).format : undefined);
          return { ...spec, val };
        }).filter(spec => spec.val !== "—" && spec.val != null && spec.val !== "0" && spec.val !== "0.00" && spec.val !== "0%");

        if (specsToRender.length === 0) return null;

        return (
          <div key={group.label}>
            <p className="text-[0.6rem] font-semibold tracking-[0.2em] uppercase text-[var(--color-blush)] mb-3">
              {group.label}
            </p>
            <div className="border border-[var(--color-platinum)] rounded-sm overflow-hidden">
              {specsToRender.map((spec, i) => (
                <div
                  key={spec.key}
                  className={`flex items-center justify-between px-5 py-3.5 text-sm ${i !== 0 ? "border-t border-[var(--color-platinum)]" : ""} ${i % 2 === 0 ? "bg-[var(--color-ivory-50)]" : "bg-white"}`}
                >
                  <span className="text-[var(--color-platinum-600)] font-medium capitalize">{spec.label}</span>
                  <span className="text-[var(--color-obsidian)] font-semibold capitalize tracking-tight">{spec.val}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
