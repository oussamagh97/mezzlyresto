import Container from "@/components/Container";

export default function MenuPage(){
  const items = [
    { name: "Pita Chicken", price: "€9.50", img: "/images/menu1.jpg", cat: "Pita" },
    { name: "Pita Beef", price: "€10.50", img: "/images/menu2.jpg", cat: "Pita" },
    { name: "Bowl Falafel", price: "€11.00", img: "/images/menu3.jpg", cat: "Bowls" },
    { name: "Batata Harra", price: "€6.00", img: "/images/menu4.jpg", cat: "Sides" },
  ];
  return (
    <section className="py-20">
      <Container>
        <h1 className="font-display text-4xl uppercase mb-6">Menu</h1>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map(i => (
            <div key={i.name} className="rounded-xl overflow-hidden bg-surface border border-white/10">
              <img src={i.img} alt="" className="h-44 w-full object-cover" />
              <div className="p-4">
                <div className="text-xs text-muted uppercase tracking-widest">{i.cat}</div>
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{i.name}</h3>
                  <span className="text-primary">{i.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}


