import Container from "./Container";

export function Hero(){
  return (
    <section className="py-24">
      <Container>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <p className="uppercase tracking-[0.15em] text-sm text-muted">Lebanese street food</p>
            <h1 className="mt-3 font-display text-6xl md:text-7xl uppercase text-[color:var(--text)] readable">
              FIRE-FUELED <span className="text-[color:var(--primary)]">MEZZLY</span> FLAVOR
            </h1>
            <p className="mt-5 text-[color:var(--muted)] max-w-prose readable text-lg leading-relaxed">
              Fresh dough, slow-cooked fillings, and sauces made in-house — served fast.
            </p>
            <div className="mt-7 flex gap-3">
              <a className="rounded-xl px-5 py-3 bg-primary text-black shadow-soft">Order online</a>
              <a className="rounded-xl px-5 py-3 bg-surface border border-white/10">Find restaurants</a>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-soft bg-surface h-72 md:h-96">
            <img src="/images/hero.jpg" alt="Mezzly oven" className="w-full h-full object-cover" />
          </div>
        </div>
      </Container>
    </section>
  );
}

