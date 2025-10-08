import Container from "./Container";

export function Feature({title, text, img, reverse=false}:{title:string; text:string; img:string; reverse?:boolean}){
  return (
    <section className="py-14">
      <Container>
        <div className={`grid md:grid-cols-2 gap-8 items-center ${reverse ? "md:[&>div:first-child]:order-2" : ""}`}>
          <div className="rounded-xl overflow-hidden shadow-soft bg-surface h-72">
            <img src={img} alt="" className="w-full h-full object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl md:text-4xl uppercase">{title}</h2>
            <p className="mt-4 text-muted">{text}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
