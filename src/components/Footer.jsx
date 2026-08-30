import { Twitter, Instagram, Youtube, Linkedin, Mail } from "./Icons.jsx";

const QUICK_LINKS = [
  { label: "About TEDx", href: "/about" },
  { label: "Our Team", href: "/team" },
  { label: "Past Events", href: "/our-legacy" },
  { label: "Our Partners", href: "/partners" },
];

const SOCIALS = [
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  { label: "Instagram", href: "https://www.instagram.com/tedxnitc/", icon: Instagram },
  { label: "YouTube", href: "https://www.youtube.com/@TEDx", icon: Youtube },
  { label: "LinkedIn", href: "https://linkedin.com/company/tedxnitc", icon: Linkedin },
  { label: "Email", href: "mailto:team.tedxnitcalicut@gmail.com", icon: Mail },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-4">
            <a href="/" className="inline-flex items-center">
              <img
                src="/x.png"
                alt="TEDx PCU"
                className="w-[200px] h-auto transition-transform duration-300 hover:-translate-y-0.5"
              />
            </a>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              This independent TEDx event is operated under license from TED.
              Our mission: to spread ideas that challenge, inspire, and
              connect the PCU community.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-ted-red text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest">
              Connect
            </h4>
            <div className="flex gap-4">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-ted-red hover:border-ted-red transition-all duration-200"
                >
                  <Icon />
                </a>
              ))}
            </div>
            <p className="text-white/50 text-sm">tedxpcu@gmail.com</p>
            <p className="text-white/50 text-sm">
              PCET's PIMPRI CHINCHWAD UNIVERSITY
              <br />
              Sate, Pune.
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">© 2026 TEDxPCU. All rights reserved.</p>
          <p className="text-white/30 text-xs text-center"> 
            This independent TEDx event is operated under license from TED.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              Privacy
            </a>
            <a href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              Code of Conduct
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
