import { Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
const footerLinks = {
  expertise: [
    {
      label: "Training",
      href: "/training",
    },
    {
      label: "Lessons",
      href: "/lessons",
    },
  ],
  products: [
    {
      label: "Shop Gear",
      href: "/products",
    },
    {
      label: "Find a Store",
      href: "/products",
    },
  ],
  company: [
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Meet the Team",
      href: "/about#team",
    },
    {
      label: "Privacy",
      href: "/privacy",
    },
  ],
};
const socialLinks = [
  {
    icon: Instagram,
    href: "#",
    label: "Instagram",
  },
  {
    icon: Twitter,
    href: "#",
    label: "Twitter",
  },
  {
    icon: Youtube,
    href: "#",
    label: "YouTube",
  },
];
export function Footer() {
  return (
    <footer className="bg-grit-dark border-t border-border grain-overlay">
      <div className="container mx-auto px-6 lg:px-12 py-16 md:py-20">
        {/* Main Footer */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="font-display text-4xl text-foreground">
                GRIT<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs mb-6">
              Raw training. Premium equipment. Zero shortcuts. Built for those who show up.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 flex items-center justify-center border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display text-sm text-foreground uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("/") ? (
                      <Link
                        to={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="hr-glow mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2026 GRIT. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
