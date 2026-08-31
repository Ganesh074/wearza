import { Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-secondary mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-display text-xl mb-3">WEARZA</h4>
          <p className="text-secondary/60 text-sm">Premium fashion, curated for every style.</p>
          <div className="flex gap-4 mt-4">
            <Instagram size={18} className="text-secondary/70 hover:text-gold cursor-pointer" />
            <Facebook size={18} className="text-secondary/70 hover:text-gold cursor-pointer" />
            <Twitter size={18} className="text-secondary/70 hover:text-gold cursor-pointer" />
          </div>
        </div>

        <div>
          <h5 className="font-accent text-sm uppercase tracking-wider mb-3 text-gold">Shop</h5>
          <ul className="space-y-2 text-sm text-secondary/70">
            <li>New Arrivals</li>
            <li>Men</li>
            <li>Women</li>
            <li>Sale</li>
          </ul>
        </div>

        <div>
          <h5 className="font-accent text-sm uppercase tracking-wider mb-3 text-gold">Help</h5>
          <ul className="space-y-2 text-sm text-secondary/70">
            <li>Contact Us</li>
            <li>Shipping Info</li>
            <li>Returns</li>
            <li>FAQs</li>
          </ul>
        </div>

        <div>
          <h5 className="font-accent text-sm uppercase tracking-wider mb-3 text-gold">Newsletter</h5>
          <p className="text-sm text-secondary/60 mb-3">Get updates on new drops.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="bg-secondary/10 border border-secondary/20 rounded-l-card px-3 py-2 text-sm w-full focus:outline-none"
            />
            <button className="bg-gold text-primary px-4 rounded-r-card text-sm font-accent">Join</button>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary/10 py-5 text-center text-xs text-secondary/40">
        © {new Date().getFullYear()} Wearza. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
