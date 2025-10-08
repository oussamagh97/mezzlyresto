import Container from "@/components/Container";

export default function CareersPage(){
  return (
    <section className="py-20">
      <Container>
        <h1 className="font-display text-4xl uppercase mb-6">Careers</h1>
        <p className="text-muted max-w-prose">We’re always on the lookout for warm people and sharp knives. Send a short intro to jobs@mezzly.example</p>
        <form className="mt-8 grid gap-3 max-w-md">
          <input placeholder="Your Name" className="bg-surface border border-white/10 rounded-xl px-4 h-11 outline-none" />
          <input placeholder="Email" className="bg-surface border border-white/10 rounded-xl px-4 h-11 outline-none" />
          <textarea placeholder="Tell us about yourself" className="bg-surface border border-white/10 rounded-xl p-4 h-32 outline-none" />
          <button className="rounded-xl px-5 py-3 bg-primary text-black shadow-soft">Send</button>
        </form>
      </Container>
    </section>
  );
}
