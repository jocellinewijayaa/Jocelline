import { Instagram, Twitter, Music, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-emerald-100/60 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold tracking-tighter mb-4">JOCELLINE.</h3>
            <p className="text-sm leading-relaxed">
              Menjelajahi keindahan alam Indonesia satu puncak demi satu puncak. 
              Tersedia untuk panduan pendakian dan kolaborasi pecinta alam.
            </p>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Connect</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://instagram.com/jocelline.wijaya" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-emerald-400 transition-colors">
                  <Instagram size={16} className="mr-2" /> @jocelline.wijaya
                </a>
              </li>
              <li>
                <a href="https://x.com/joceawijaya" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-emerald-400 transition-colors">
                  <Twitter size={16} className="mr-2" /> @joceawijaya
                </a>
              </li>
              <li>
                <a href="https://tiktok.com/@kocakzgimang" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-emerald-400 transition-colors">
                  <Music size={16} className="mr-2" /> @kocakzgimang
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <p className="flex items-center">
                <Mail size={16} className="mr-2" /> jocelline.wijayaa@gmail.com
              </p>
              <p className="flex items-center">
                <Phone size={16} className="mr-2" /> +62821-7003-9332
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-emerald-900 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Jocelline Aurora. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
