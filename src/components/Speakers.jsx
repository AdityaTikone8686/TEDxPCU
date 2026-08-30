import { SPEAKERS } from "../data/speakers.js";
import { Linkedin, Instagram, Twitter, Globe } from "./Icons.jsx";

const LINK_ICON = { linkedin: Linkedin, instagram: Instagram, twitter: Twitter, globe: Globe };
const LINK_LABEL = { linkedin: "LinkedIn", instagram: "Instagram", twitter: "Twitter", globe: "Website" };

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
}

function SpeakerCard({ speaker }) {
  return (
    <div className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d0d] cursor-pointer">
      <div className="relative w-full aspect-[3/4] overflow-hidden">
        <img
          src={speaker.image}
          alt={speaker.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover grayscale-0 group-hover:grayscale group-hover:scale-105 transition-all duration-500"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-5xl font-black text-white/10 -z-10">
          {initials(speaker.name)}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-white/80 text-sm leading-relaxed text-center mb-5">
            {speaker.bio}
          </p>
          <div className="flex gap-3">
            {speaker.links.map((link) => {
              const Icon = LINK_ICON[link.type];
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${speaker.name} ${LINK_LABEL[link.type]}`}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-ted-red hover:border-ted-red transition-all"
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="w-8 h-0.5 bg-ted-red mb-3" />
        <h3 className="text-white font-bold text-base leading-tight">
          {speaker.name}
        </h3>
        <p className="text-white/40 text-sm mt-1">{speaker.title}</p>
      </div>
    </div>
  );
}

export default function Speakers() {
  return (
    <section id="speakers" className="bg-black py-24 px-6">
      <div className="max-w-[90rem] mx-auto">
        <div className="text-center mb-16">
          <p className="text-ted-red text-sm font-semibold tracking-[0.3em] uppercase mb-3">
            Voices That Matter
          </p>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Meet the Speakers
          </h2>
          <p className="mt-4 text-white/40 max-w-xl mx-auto text-base">
            Six extraordinary minds. One stage. Ideas that will challenge the
            way you see the world.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SPEAKERS.map((speaker) => (
            <SpeakerCard key={speaker.name} speaker={speaker} />
          ))}
        </div>
      </div>
    </section>
  );
}
