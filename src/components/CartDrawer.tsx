import { useEffect, useMemo, useState } from "react";
import { governorates, products, t, type Lang } from "../content";
import { CONTACT_EMAIL, FREE_SHIPPING_FROM, SHIPPING_FEE, WHATSAPP_NUMBER } from "../config";
import { fmt } from "../utils/format";

interface Props {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  cart: Record<string, number>;
  change: (id: string, d: number) => void;
  clear: () => void;
}

type Step = "cart" | "form" | "done";
type Payment = "cod" | "wallet";

interface Order {
  no: string;
  total: number;
  text: string;
}

const normalizePhone = (v: string) =>
  v
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[\s-]/g, "");

const inputCls =
  "w-full bg-white/60 border border-moss/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-clay focus:bg-white transition-colors";

export default function CartDrawer({ open, onClose, lang, cart, change, clear }: Props) {
  const c = t[lang];
  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState({ name: "", phone: "", gov: "", address: "", notes: "" });
  const [payment, setPayment] = useState<Payment>("cod");
  const [phoneErr, setPhoneErr] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);

  const items = products.filter((p) => cart[p.id]);
  const subtotal = useMemo(() => items.reduce((s, p) => s + p.price * cart[p.id], 0), [items, cart]);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remaining = FREE_SHIPPING_FROM - subtotal;
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);

  // Return to cart view when drawer reopens (unless showing order confirmation)
  useEffect(() => {
    if (!open && step === "form") setStep("cart");
  }, [open, step]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = normalizePhone(form.phone);
    if (!/^01[0125]\d{8}$/.test(phone)) {
      setPhoneErr(true);
      return;
    }
    setPhoneErr(false);
    const no = "RGV-" + Math.floor(100000 + Math.random() * 900000);
    const gov = governorates.find((g) => g[0] === form.gov || g[1] === form.gov);
    const lines = items.map((p) => `• ${p.name[lang]} × ${cart[p.id]} = ${fmt(p.price * cart[p.id])} EGP`);
    const text = [
      `REGENVELLE — ${no}`,
      ...lines,
      `${c.cart.shipping}: ${shipping === 0 ? c.cart.free : fmt(shipping) + " EGP"}`,
      `${c.cart.total}: ${fmt(total)} EGP`,
      "",
      `${form.name} — ${phone}`,
      `${gov ? gov[lang === "ar" ? 0 : 1] : form.gov} — ${form.address}`,
      form.notes ? `${form.notes}` : "",
      `${payment === "cod" ? c.checkout.cod : c.checkout.wallet}`,
    ]
      .filter(Boolean)
      .join("\n");
    setOrder({ no, total, text });
    setStep("done");
    clear();
  };

  const wa = order && WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(order.text)}`
    : null;

  const finish = () => {
    setStep("cart");
    setOrder(null);
    setForm({ name: "", phone: "", gov: "", address: "", notes: "" });
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-50 transition ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />
      <aside
        className={`absolute top-0 bottom-0 end-0 w-full max-w-md bg-ivory shadow-2xl flex flex-col transition-transform duration-500 ${
          open ? "translate-x-0" : "ltr:translate-x-full rtl:-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 h-20 border-b border-moss/10 shrink-0">
          <h3 className="font-display text-3xl text-moss">
            {step === "form" ? c.checkout.title : step === "done" ? c.checkout.successTitle : c.cart.title}
          </h3>
          <button onClick={onClose} className="p-2 text-moss" aria-label="Close">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* CART STEP */}
        {step === "cart" && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <p className="text-center text-ink/55 mt-16">{c.cart.empty}</p>
              ) : (
                <>
                  <div className="mt-2 mb-2 p-4 rounded-2xl bg-sand/70">
                    <p className="text-xs text-moss mb-2">
                      {remaining > 0 ? c.cart.freeLeft(remaining) : c.cart.freeDone}
                    </p>
                    <div className="h-1.5 rounded-full bg-moss/10 overflow-hidden">
                      <div
                        className="h-full bg-clay rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                  <ul className="divide-y divide-moss/10">
                    {items.map((p) => (
                      <li key={p.id} className="py-5 flex gap-4">
                        <img src={p.image} alt="" className="w-20 h-24 object-cover rounded-xl" />
                        <div className="flex-1">
                          <div className="font-display text-xl text-moss leading-tight">{p.name[lang]}</div>
                          <div className="text-xs text-ink/50 mt-1" dir="ltr">{p.size}</div>
                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center border border-moss/25 rounded-full text-moss" dir="ltr">
                              <button onClick={() => change(p.id, -1)} className="w-8 h-8" aria-label="-">−</button>
                              <span className="w-6 text-center text-sm">{cart[p.id]}</span>
                              <button onClick={() => change(p.id, 1)} className="w-8 h-8" aria-label="+">+</button>
                            </div>
                            <span className="text-sm font-medium text-moss">
                              {fmt(p.price * cart[p.id])} {c.shop.currency}
                            </span>
                          </div>
                          <button
                            onClick={() => change(p.id, -cart[p.id])}
                            className="mt-2 text-xs text-ink/45 hover:text-clay underline underline-offset-2"
                          >
                            {c.cart.remove}
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            {items.length > 0 && (
              <div className="border-t border-moss/10 p-6 shrink-0">
                <dl className="space-y-2 text-sm text-ink/70">
                  <div className="flex justify-between">
                    <dt>{c.cart.subtotal}</dt>
                    <dd>{fmt(subtotal)} {c.shop.currency}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>{c.cart.shipping}</dt>
                    <dd>{shipping === 0 ? c.cart.free : `${fmt(shipping)} ${c.shop.currency}`}</dd>
                  </div>
                  <div className="flex justify-between text-moss text-lg font-semibold pt-2 border-t border-moss/10">
                    <dt>{c.cart.total}</dt>
                    <dd>{fmt(total)} {c.shop.currency}</dd>
                  </div>
                </dl>
                <button
                  onClick={() => setStep("form")}
                  className="mt-5 w-full bg-moss hover:bg-moss-light text-ivory rounded-full py-4 text-sm font-medium transition-colors"
                >
                  {c.cart.checkout}
                </button>
              </div>
            )}
          </>
        )}

        {/* FORM STEP */}
        {step === "form" && (
          <form onSubmit={submit} className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <button
                type="button"
                onClick={() => setStep("cart")}
                className="text-xs text-clay underline underline-offset-2"
              >
                ← {c.checkout.back}
              </button>
              <input required value={form.name} onChange={set("name")} placeholder={c.checkout.name} className={inputCls} autoComplete="name" />
              <div>
                <input
                  required
                  dir="ltr"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(e) => {
                    setPhoneErr(false);
                    set("phone")(e);
                  }}
                  placeholder={c.checkout.phone}
                  className={`${inputCls} ${phoneErr ? "border-red-500" : ""} text-start`}
                  autoComplete="tel"
                />
                {phoneErr && <p className="text-xs text-red-600 mt-1.5">{c.checkout.phoneErr}</p>}
              </div>
              <select required value={form.gov} onChange={set("gov")} className={inputCls}>
                <option value="">{c.checkout.govPlaceholder}</option>
                {governorates.map((g) => (
                  <option key={g[1]} value={g[lang === "ar" ? 0 : 1]}>
                    {g[lang === "ar" ? 0 : 1]}
                  </option>
                ))}
              </select>
              <textarea
                required
                rows={3}
                value={form.address}
                onChange={set("address")}
                placeholder={c.checkout.address}
                className={`${inputCls} resize-none`}
                autoComplete="street-address"
              />
              <input value={form.notes} onChange={set("notes")} placeholder={c.checkout.notes} className={inputCls} />

              <fieldset className="pt-2">
                <legend className="text-sm font-medium text-moss mb-3">{c.checkout.payment}</legend>
                {(["cod", "wallet"] as Payment[]).map((m) => (
                  <label
                    key={m}
                    className={`flex items-start gap-3 p-4 rounded-xl border mb-2 cursor-pointer transition-colors ${
                      payment === m ? "border-moss bg-moss/5" : "border-moss/15"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pay"
                      checked={payment === m}
                      onChange={() => setPayment(m)}
                      className="mt-1 accent-[#2b3a2f]"
                    />
                    <span className="text-sm">
                      <span className="block text-ink">{m === "cod" ? c.checkout.cod : c.checkout.wallet}</span>
                      {m === "wallet" && payment === "wallet" && (
                        <span className="block text-xs text-ink/55 mt-1">{c.checkout.walletHint}</span>
                      )}
                    </span>
                  </label>
                ))}
              </fieldset>
            </div>
            <div className="border-t border-moss/10 p-6 shrink-0">
              <div className="flex justify-between text-moss mb-4">
                <span>{c.cart.total}</span>
                <span className="font-semibold text-lg">{fmt(total)} {c.shop.currency}</span>
              </div>
              <button className="w-full bg-moss hover:bg-moss-light text-ivory rounded-full py-4 text-sm font-medium transition-colors">
                {c.checkout.place}
              </button>
            </div>
          </form>
        )}

        {/* DONE STEP */}
        {step === "done" && order && (
          <div className="flex-1 overflow-y-auto px-6 py-10 text-center">
            <div className="mx-auto w-16 h-16 rounded-full bg-moss text-ivory grid place-items-center">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="m5 12 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="mt-6 text-ink/70 leading-relaxed">{c.checkout.successText}</p>
            <div className="mt-6 inline-block bg-sand/70 rounded-2xl px-6 py-4">
              <div className="text-xs text-ink/55">{c.checkout.orderNo}</div>
              <div className="font-display text-3xl text-moss mt-1" dir="ltr">{order.no}</div>
              <div className="text-sm text-moss mt-1">{fmt(order.total)} {c.shop.currency}</div>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] text-white rounded-full py-4 text-sm font-medium"
                >
                  {c.checkout.whatsapp}
                </a>
              )}
              <button
                onClick={finish}
                className="border border-moss/30 text-moss rounded-full py-4 text-sm font-medium hover:bg-moss hover:text-ivory transition-colors"
              >
                {c.checkout.continue}
              </button>
            </div>
            <p className="mt-8 text-xs text-ink/40" dir="ltr">{CONTACT_EMAIL}</p>
          </div>
        )}
      </aside>
    </div>
  );
}
