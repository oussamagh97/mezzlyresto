import Container from "@/components/Container";

export default function StoryPage(){
  return (
    <section className="py-20">
      <Container>
        <h1 className="font-display text-4xl uppercase mb-6">Our Story</h1>
        <p className="text-muted max-w-prose">
          Born from late-night cravings and family recipes, Mezzly brings fire-fueled Levantine street food
          to your neighborhood. We mix tradition with playful twists, keeping everything fresh and homemade.
        </p>
      </Container>
    </section>
  );
}
