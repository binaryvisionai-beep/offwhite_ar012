import { Reveal } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { ReservationForm } from "@/components/ReservationForm";
import { Shield, Sparkles, Heart } from "lucide-react";

const TRUST = [
  { icon: Shield, label: "Instant Confirmation" },
  { icon: Sparkles, label: "No Hidden Charges" },
  { icon: Heart, label: "Personalised Experience" },
];

export function ReserveSection() {
  return (
    <section id="reserve" className="bg-reserve-section section-pad">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-12">        <Reveal variant="fade-up" className="text-center">
          <ScriptLabel className="text-[clamp(2.4rem,5.5vw,4rem)]">
            Reserve An Evening To Remember
          </ScriptLabel>
          <p className="mt-6 text-[var(--ink)] text-[17px] font-light max-w-lg mx-auto leading-[1.9]">
            Select your date, time, and experience — Level 4 fine dining or Level 5 events.
          </p>
        </Reveal>

        <Reveal variant="scale" delay={0.15} className="mt-14 reserve-form-panel p-8 lg:p-14 gold-glow">
          <ReservationForm />
        </Reveal>

        <Reveal delay={0.25} className="mt-10 flex flex-wrap justify-center gap-8 lg:gap-12">
          {TRUST.map(({ icon: Icon, label }) => (
            <div key={label} className="trust-pill">
              <Icon size={16} className="text-[var(--gold)]" strokeWidth={1.2} />
              {label}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
