import Link from "next/link";
import { Leaf, Instagram, Twitter, Facebook } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-forest-950 border-t border-white/5 pt-16 pb-8 z-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <Leaf className="text-gold-400" size={24} />
              <span className="font-serif text-2xl tracking-widest text-white">
                FOREST HAVEN
              </span>
            </Link>
            <p className="text-white/60 max-w-sm font-light leading-relaxed">
              An exclusive sanctuary hidden deep within the ancient woods. Experience luxury redefined through raw nature, architectural brilliance, and unmatched tranquility.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg tracking-widest mb-6 text-white">EXPLORE</h4>
            <ul className="space-y-4">
              {["Experience", "Gallery", "The Estate", "Reservations", "Contact"].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-white/60 hover:text-gold-400 transition-colors text-sm uppercase tracking-wider"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg tracking-widest mb-6 text-white">CONTACT</h4>
            <address className="not-italic text-white/60 space-y-4 font-light text-sm">
              <p>1000 Whispering Pines Way</p>
              <p>Cascade Mountains, WA 98236</p>
              <p className="pt-2 hover:text-gold-400 transition-colors cursor-pointer">
                reservations@foresthaven.com
              </p>
              <p className="hover:text-gold-400 transition-colors cursor-pointer">
                +1 (800) 555-0199
              </p>
            </address>
            <div className="flex gap-4 mt-8">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-gold-400 hover:text-gold-400 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-gold-400 hover:text-gold-400 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:border-gold-400 hover:text-gold-400 transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-white/40 text-xs tracking-wider">
          <p>&copy; {new Date().getFullYear()} Forest Haven Retreat. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
