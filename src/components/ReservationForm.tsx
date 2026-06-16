import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, Loader2, Check } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { LuxButton } from "@/components/luxury/LuxButton";
import { EASE_LUXURY } from "@/lib/motion";

type FormData = {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  experience: string;
  requests: string;
};

const initial: FormData = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "",
  experience: "level4",
  requests: "",
};

export function ReservationForm({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [data, setData] = useState<FormData>(initial);
  const [focused, setFocused] = useState<string | null>(null);

  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((d) => ({ ...d, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name || !data.phone || !data.date || !data.time || !data.guests) {
      setStatus("error");
      return;
    }
    setStatus("loading");

    const msg = encodeURIComponent(
      `Reservation Request — The Off White\n\nName: ${data.name}\nPhone: ${data.phone}\nEmail: ${data.email || "—"}\nDate: ${data.date}\nTime: ${data.time}\nGuests: ${data.guests}\nExperience: ${data.experience === "level5" ? "Level 5 Events" : "Level 4 Fine Dining"}\nSpecial Requests: ${data.requests || "None"}`,
    );

    setTimeout(() => {
      window.open(`https://wa.me/${SITE.whatsapp}?text=${msg}`, "_blank");
      setStatus("success");
    }, 900);
  };

  const inputCls = "lux-input";

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE_LUXURY }}
        className="flex flex-col items-center text-center py-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
          className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--gold)] to-[var(--cocoa)] flex items-center justify-center text-white shadow-[var(--lux-glow)]"
        >
          <Check size={28} strokeWidth={1.5} />
        </motion.div>
        <h3 className="mt-6 text-2xl italic text-[var(--ink)]">Reservation Submitted</h3>
        <p className="mt-3 text-[15px] text-[var(--ink-muted)] max-w-sm font-light leading-[1.85]">
          Thank you, {data.name}. We&apos;ll contact you shortly to confirm your table.
        </p>
        <LuxButton type="button" variant="outline" className="mt-8" onClick={() => { setData(initial); setStatus("idle"); }}>
          Close
        </LuxButton>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className={compact ? "space-y-4" : "space-y-5"}>
      <div className={`grid grid-cols-1 ${compact ? "" : "md:grid-cols-2"} gap-5`}>
        <div className="relative">
          <input
            className={inputCls}
            placeholder="Your Name"
            value={data.name}
            onChange={set("name")}
            onFocus={() => setFocused("name")}
            onBlur={() => setFocused(null)}
            aria-invalid={status === "error" && !data.name}
          />
          {focused === "name" && <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent" />}
        </div>
        <input className={inputCls} placeholder="Phone Number" value={data.phone} onChange={set("phone")} />
        <input className={inputCls} type="email" placeholder="Email (optional)" value={data.email} onChange={set("email")} />
      </div>

      <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-3" : "md:grid-cols-3"} gap-5`}>
        <div className="relative">
          <input type="date" className={inputCls + " pr-10"} value={data.date} onChange={set("date")} />
          <Calendar size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" />
        </div>
        <div className="relative">
          <select className={inputCls + " appearance-none pr-10"} value={data.time} onChange={set("time")}>
            <option value="">Time</option>
            {["12:30", "13:00", "18:00", "19:00", "19:30", "20:00", "20:30", "21:00"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          <Clock size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" />
        </div>
        <div className="relative">
          <select className={inputCls + " appearance-none pr-10"} value={data.guests} onChange={set("guests")}>
            <option value="">Guests</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
            ))}
          </select>
          <Users size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" />
        </div>
      </div>

      <div className="relative">
        <select className={inputCls + " appearance-none pr-10"} value={data.experience} onChange={set("experience")}>
          <option value="level4">Level 4 — Fine Dining</option>
          <option value="level5">Level 5 — Events</option>
        </select>
      </div>

      {!compact && (
        <textarea
          className={inputCls + " min-h-[88px] resize-none"}
          placeholder="Special requests (optional)"
          value={data.requests}
          onChange={set("requests")}
        />
      )}

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-[var(--cocoa-dark)] font-light"
            role="alert"
          >
            Please complete all required fields.
          </motion.p>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row gap-3">
        <LuxButton type="submit" variant="gold" disabled={status === "loading"} className="flex-1 !py-4">
          {status === "loading" ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 size={16} className="animate-spin" /> Sending…
            </span>
          ) : (
            "Reserve"
          )}
        </LuxButton>
        <LuxButton type="button" variant="outline" className="flex-1 !py-4" onClick={() => { setData(initial); setStatus("idle"); }}>
          Cancel
        </LuxButton>
        <LuxButton href={`https://wa.me/${SITE.whatsapp}`} external variant="outline" className="flex-1 !py-4">
          WhatsApp
        </LuxButton>
      </div>
    </form>
  );
}
