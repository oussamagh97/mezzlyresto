import Container from "@/components/Container";

export default function RestaurantsPage(){
  const branches = [
    { name: "Ixelles", address: "Rue du Prince, 11, 1050", map: "https://www.google.com/maps" },
    { name: "Jette", address: "Place Reine Astrid, 8, 1090", map: "https://www.google.com/maps" },
  ];
  return (
    <section className="py-20">
      <Container>
        <h1 className="font-display text-4xl uppercase mb-6">Restaurants</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            {branches.map(b => (
              <div key={b.name} className="rounded-xl p-4 bg-surface border border-white/10">
                <div className="font-semibold">{b.name}</div>
                <div className="text-muted">{b.address}</div>
                <a className="text-sm text-primary" href={b.map} target="_blank">Open in Maps</a>
              </div>
            ))}
          </div>
          <div className="rounded-xl overflow-hidden border border-white/10">
            <iframe
              title="Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=4.33,50.80,4.42,50.86&layer=mapnik"
              className="w-full h-[420px]"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
