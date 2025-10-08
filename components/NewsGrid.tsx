import Container from "./Container";

export function NewsGrid({items}:{items:{title:string; date:string; img:string; href:string}[]}){
  return (
    <section className="py-20">
      <Container>
        <h3 className="font-display text-3xl uppercase mb-8">News / Collabs</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((n)=>(
            <a key={n.title} href={n.href} className="group rounded-xl overflow-hidden bg-surface border border-white/10">
              <img src={n.img} alt="" className="h-44 w-full object-cover group-hover:scale-[1.02] transition-transform" />
              <div className="p-4">
                <p className="text-xs text-muted">{n.date}</p>
                <h4 className="mt-1 font-semibold">{n.title}</h4>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
