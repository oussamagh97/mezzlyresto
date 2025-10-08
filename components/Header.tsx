import Link from "next/link";
import LanguageSwitch from "./LanguageSwitch";
import Container from "./Container";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-black/30 border-b border-white/10">
      <Container>
        <div className="h-16 flex items-center justify-between">
          {/* --- Left side: Logo + Title --- */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/images/hero.jpg"
                alt="Mezzly Logo"
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="font-display text-xl uppercase tracking-widest">
                MEZZLY
              </span>
            </Link>
          </div>

          {/* --- Center/Right: Navigation --- */}
          <nav className="hidden md:flex gap-6 text-sm uppercase tracking-wider">
            <Link href="/menu">Menu</Link>
            <Link href="/restaurants">Restaurants</Link>
            <Link href="/story">Story</Link>
            <Link href="/careers">Careers</Link>
          </nav>

          {/* --- Right: Order button + Language switch --- */}
          <div className="flex items-center gap-3">
            <a className="rounded-xl px-4 py-2 bg-primary text-black shadow-soft text-sm">
              Order
            </a>
            <LanguageSwitch />
          </div>
        </div>
      </Container>
    </header>
  );
}
