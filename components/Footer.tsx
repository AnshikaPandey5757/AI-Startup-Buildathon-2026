import Link from "next/link";
import { Sparkles, MapPin, Phone } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const footerLinks = {
  Company:  ["About Us", "Careers", "Press Room", "Blog", "Contact Us"],
  Services: ["Hair Salons", "Bridal Packages", "Spa & Wellness", "Grooming", "Nail Art", "Skincare"],
  Cities:   ["Mumbai", "Bangalore", "Delhi", "Pune", "Hyderabad"],
  Areas:    ["Bandra", "Juhu", "Andheri", "Colaba", "Worli", "Powai", "Lower Parel"],
};

const socials = [
  { Icon: InstagramIcon, href: "#", label: "Instagram" },
  { Icon: TwitterIcon,   href: "#", label: "Twitter"   },
  { Icon: YoutubeIcon,   href: "#", label: "YouTube"   },
  { Icon: FacebookIcon,  href: "#", label: "Facebook"  },
];

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1E] text-[#FAF6F1]">
      <div className="container-xl py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 lg:gap-8">

          {/* Brand Column — spans 2 cols */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl gradient-burgundy flex items-center justify-center">
                <Sparkles className="w-4.5 h-4.5 text-[#E8D5A3]" />
              </div>
              <span className="font-serif font-bold text-xl text-white">
                Glow<span className="text-[#C9952A]">Book</span>
              </span>
            </Link>
            <p className="text-[#6B6B73] text-sm leading-relaxed mb-6 max-w-xs">
              Mumbai's premier beauty salon marketplace. Discover, compare, and instantly book
              premium beauty services near you.
            </p>

            {/* Socials */}
            <div className="flex gap-3 mb-8">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/8 hover:bg-[#7C1D35] flex items-center justify-center transition-colors duration-200"
                >
                  <Icon className="w-4 h-4 text-white" />
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2">
              <a href="mailto:hello@glowbook.in" className="flex items-center gap-2 text-xs text-[#6B6B73] hover:text-[#C9952A] transition-colors">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                Mumbai, Maharashtra — India
              </a>
              <a href="tel:+918000000000" className="flex items-center gap-2 text-xs text-[#6B6B73] hover:text-[#C9952A] transition-colors">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                +91 8000 000 000
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-serif font-semibold text-white text-sm mb-4 tracking-wide">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-xs text-[#6B6B73] hover:text-[#E8D5A3] transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#6B6B73]">
            © 2025 GlowBook Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-xs text-[#6B6B73] hover:text-[#E8D5A3] transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
