import { Users, Mic, Clock } from "./Icons.jsx";

const CAROUSEL_IMAGES = [1, 2, 3, 4, 5, 6].map((n) => `/carousel/${n}.jpeg`);

const STATS = [
  { icon: Users, value: "200+", label: "Attendees" },
  { icon: Mic, value: "6", label: "Speakers" },
  { icon: Clock, value: "6", label: "Sessions" },
];

export default function Overview() {
  const loop = [...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES];

  return (
    <section id="overview" className="bg-[#0d0d0d] py-24 overflow-hidden relative">
      <div className="w-full overflow-hidden mb-20">
        <div className="flex gap-6 w-max animate-marquee pl-6">
          {loop.map((src, i) => (
            <div
              key={i}
              className="relative w-[320px] md:w-[480px] aspect-video rounded-xl overflow-hidden border border-white/10 bg-white/5 group"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-ted-red text-sm font-semibold tracking-[0.3em] uppercase mb-3">
              What's TEDxPCU 2026?
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
              One Day. Eight Voices.
              <br />
              <span className="text-ted-red">Infinite Ideas.</span>
            </h2>
            <blockquote className="border-l-4 border-ted-red pl-5 my-6">
              <p className="text-white/60 italic text-lg">
                "Ideas worth spreading aren't just those that comfort us —
                they're the ones that disturb us just enough to make us
                grow."
              </p>
            </blockquote>
            <p className="text-white/50 mb-6 leading-relaxed">
              On 18th March 2026, National Institute of Technology will open
              its doors to an extraordinary gathering of thinkers,
              innovators, and storytellers. TEDxPCU 2026 brings together
              voices from AI and climate tech to neuroscience and social
              entrepreneurship — all under one roof.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-ted-red/10 border border-ted-red/30 text-ted-red text-sm rounded-full">
                18 March 2026
              </span>
              <span className="px-4 py-2 bg-white/5 border border-white/10 text-white/60 text-sm rounded-full">
                Kozhikode, Kerala
              </span>
              <span className="px-4 py-2 bg-white/5 border border-white/10 text-white/60 text-sm rounded-full">
                NITC Campus
              </span>
            </div>
          </div>

          <div className="grid gap-4">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex items-center gap-5 p-6 rounded-2xl border border-white/10 bg-black hover:border-ted-red/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-ted-red/10 flex items-center justify-center">
                  <Icon className="text-ted-red" />
                </div>
                <div>
                  <p className="text-3xl font-black text-white">{value}</p>
                  <p className="text-white/40 text-sm">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
