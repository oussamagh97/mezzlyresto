import { Hero } from "@/components/Hero";
import { Feature } from "@/components/Feature";
import { DeliveryStrip } from "@/components/DeliveryStrip";
import { NewsGrid } from "@/components/NewsGrid";

export default function Home(){
  const news = [
    { title: "The New Dynamite Shrimps", date: "Sep 2025", img: "/images/news1.jpg", href:"#"},
    { title: "Le Phenicie Aussi maintenant sur Ath", date: "Aug 2025", img: "/images/news2.jpg", href:"#"},
  ];
  return (
    <>
      <Hero />
      <Feature title="Saveurs Authentiques" text="Recipes inspired by Levantine street food—done our way." img="/images/f1.jpg"/>
      <Feature title="Tout est fait maison" text="We prep meats, sauces, and dough in-house, daily." img="/images/f2.jpg" reverse/>
      <Feature title="Accueil chaleureux" text="Fast service, warm people, cozy space." img="/images/f3.jpg"/>
      <DeliveryStrip />
      <NewsGrid items={news} />
    </>
  );
}

