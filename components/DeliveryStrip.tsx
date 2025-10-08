import Container from "./Container";

export function DeliveryStrip(){
  return (
    <section className="py-10 border-y border-white/10 bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.02),transparent)]">
      <Container>
        <p className="uppercase tracking-widest text-xs text-muted mb-6">Available on</p>
        <div className="flex flex-wrap items-center gap-6 opacity-90">
          <img src="/logos/ubereats.svg" className="h-8" alt="Uber Eats" />
          <img src="/logos/deliveroo.svg" className="h-8" alt="Deliveroo" />
          <img src="/logos/takeaway.svg" className="h-8" alt="Takeaway" />
        </div>
      </Container>
    </section>
  );
}
