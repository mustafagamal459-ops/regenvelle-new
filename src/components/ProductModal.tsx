import { useEffect } from "react";
import { t, type Lang, type Product } from "../content";
import { fmt } from "../utils/format";

interface Props {
  product: Product | null;
  lang: Lang;
  onClose: () => void;
  onAdd: (id: string) => void;
}

export default function ProductModal({ product, lang, onClose, onAdd }: Props) {
  const c = t[lang];

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-ivory rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto grid md:grid-cols-2 shadow-2xl">
        <img src={product.image} alt={product.name[lang]} className="w-full h-64 md:h-full object-cover" />
        <div className="p-8 md:p-10 flex flex-col">
          <button
            onClick={onClose}
            className="absolute top-4 end-4 w-10 h-10 rounded-full bg-ivory/90 grid place-items-center text-moss"
            aria-label={c.shop.close}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
          <span className="text-xs text-clay font-medium">{product.tag[lang]}</span>
          <h3 className="font-display text-4xl text-moss mt-2 leading-tight">{product.name[lang]}</h3>
          <div className="text-sm text-ink/50 mt-2" dir="ltr">{product.size}</div>
          <p className="mt-5 text-ink/70 leading-relaxed">{product.desc[lang]}</p>
          <div className="mt-6 p-4 rounded-2xl bg-sand/70">
            <div className="text-xs font-semibold text-moss mb-1">{c.shop.usage}</div>
            <p className="text-sm text-ink/70 leading-relaxed">{product.usage[lang]}</p>
          </div>
          <div className="mt-auto pt-8 flex items-center justify-between gap-4">
            <span className="text-2xl font-medium text-moss">
              {fmt(product.price)} <span className="text-sm text-ink/55">{c.shop.currency}</span>
            </span>
            <button
              onClick={() => {
                onAdd(product.id);
                onClose();
              }}
              className="bg-moss hover:bg-moss-light text-ivory px-7 py-3.5 rounded-full text-sm font-medium transition-colors"
            >
              {c.shop.add}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
