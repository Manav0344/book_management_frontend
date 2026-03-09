import React, { useState } from "react";

const Footer = () => {
  const [hoveredLink, setHoveredLink] = useState(null);

  const links = {
    Explore: ["New Arrivals", "Bestsellers", "Fiction", "Non-Fiction", "Children's Books"],
    Account: ["My Profile", "Order History", "Wishlist", "Gift Cards"],
    Support: ["FAQ", "Shipping Info", "Returns", "Contact Us"],
  };

  return (
    <footer style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
      className="relative bg-neutral-950 text-neutral-300 overflow-hidden">

      {/* Decorative top border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-60" />

      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, #ffffff08 40px, #ffffff08 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, #ffffff08 40px, #ffffff08 41px)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-10">

        {/* Top: Brand + Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">

          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-amber-400 text-3xl">📖</span>
              <span className="text-white text-2xl font-bold tracking-tight"
                style={{ fontFamily: "'Palatino Linotype', Palatino, serif", letterSpacing: "-0.02em" }}>
                BookStore
              </span>
            </div>
            <p className="text-sm text-neutral-500 leading-relaxed mb-6">
              Curating stories that change the way you see the world — one page at a time.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: "𝕏", label: "Twitter" },
                { icon: "f", label: "Facebook" },
                { icon: "in", label: "LinkedIn" },
                { icon: "▶", label: "YouTube" },
              ].map(({ icon, label }) => (
                <button key={label} title={label}
                  className="w-9 h-9 rounded-full border border-neutral-700 flex items-center justify-center text-xs text-neutral-400 hover:border-amber-500 hover:text-amber-400 hover:bg-amber-500/10 transition-all duration-300">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-white text-xs font-semibold tracking-widest uppercase mb-5 flex items-center gap-2">
                <span className="w-4 h-px bg-amber-500 inline-block" />
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#"
                      onMouseEnter={() => setHoveredLink(item)}
                      onMouseLeave={() => setHoveredLink(null)}
                      className="text-sm text-neutral-500 hover:text-amber-400 transition-colors duration-200 flex items-center gap-2 group">
                      <span className={`w-0 h-px bg-amber-400 transition-all duration-300 ${hoveredLink === item ? "w-3" : "w-0"}`} />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border border-neutral-800 rounded-2xl p-6 mb-12 bg-white/[0.02] flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-semibold text-sm mb-1">Join our reading community</p>
            <p className="text-neutral-500 text-xs">Get weekly picks, author spotlights & exclusive deals.</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <input type="email" placeholder="your@email.com"
              className="flex-1 md:w-56 px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-700 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition-colors duration-200" />
            <button className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-sm font-semibold transition-colors duration-200 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-neutral-800 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-600">
          <p>© 2025 <span className="text-neutral-400">BookStore</span>. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map((item) => (
              <a key={item} href="#" className="hover:text-amber-400 transition-colors duration-200">{item}</a>
            ))}
          </div>
          <p className="flex items-center gap-1">Made with <span className="text-amber-500">♥</span> for book lovers</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;