import Container from "./Container";
import Link from "next/link";

export default function Footer(){
  return (
    <footer className="mt-20 border-t border-white/10">
      <Container>
        <div className="py-10 grid md:grid-cols-4 gap-8 text-sm text-muted">
          <div>
            <div className="font-display text-2xl text-text">Mezzly</div>
            <p className="mt-2">Lebanese street food, done our way.</p>
          </div>
          <div>
            <div className="text-text font-semibold mb-2">Links</div>
            <ul className="space-y-1">
              <li><Link href="/menu">Menu</Link></li>
              <li><Link href="/restaurants">Restaurants</Link></li>
              <li><Link href="/story">Story</Link></li>
              <li><Link href="/careers">Careers</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-text font-semibold mb-2">Legal</div>
            <ul className="space-y-1">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
          </div>
          <div>
            <div className="text-text font-semibold mb-2">Follow</div>
            <ul className="space-y-1">
              <li><a href="#">Instagram</a></li>
              <li><a href="#">TikTok</a></li>
              <li><a href="#">Facebook</a></li>
            </ul>
          </div>
        </div>
        <div className="py-6 text-xs text-center text-muted border-t border-white/10">© {new Date().getFullYear()} Mezzly</div>
      </Container>
    </footer>
  );
}
