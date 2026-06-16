import { Reveal } from "../Reveal";
import { ScriptLabel } from "@/components/luxury/ScriptLabel";
import { LuxButton } from "@/components/luxury/LuxButton";
import { SIGNATURE_DISHES } from "@/lib/site-data";
import { IMG } from "@/lib/images";

export function Dishes() {
  return (
    <section id="culinary" className="bg-gold-texture section-pad relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12 relative">
        <Reveal className="text-center mb-14 lg:mb-16">
          <ScriptLabel>Signature Dishes</ScriptLabel>
          <h2 className="mt-4 heading-section text-[clamp(2rem,3.8vw,3.4rem)]">Art on a Plate</h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {SIGNATURE_DISHES.map((dish, i) => (
            <Reveal key={dish.name} delay={i * 0.06} variant="fade-up">
              <article className="lux-card bg-[var(--ivory)]/75 backdrop-blur-[2px] border border-[var(--border)]/40 overflow-hidden h-full flex flex-col">
                <div className="lux-image-frame aspect-[4/5] overflow-hidden">
                  <img
                    src={IMG[dish.img as keyof typeof IMG]}
                    alt={dish.name}
                    className="h-full w-full object-cover lux-card-img"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[var(--gold)]">{dish.category}</p>
                  <h3 className="dish-card-title mt-2">{dish.name}</h3>
                  <p className="dish-card-price">{dish.price}</p>
                  <p className="dish-card-notes flex-1">{dish.notes}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <LuxButton to="/menu" variant="outline">View Full Menu</LuxButton>
        </Reveal>
      </div>
    </section>
  );
}
