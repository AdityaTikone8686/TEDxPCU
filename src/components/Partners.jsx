const PARTNERS = [
  { name: "GPS Renewables", href: "https://gpsrenewables.com/" },
  { name: "Swiggy", href: "https://www.swiggy.com/" },
  { name: "Farmcart", href: "http://myfarmcart.com/" },
  { name: "Giftlane", href: null },
];

export default function Partners() {
  const loop = [...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <section className="bg-black border-t border-white/5 py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-white/30 text-sm font-semibold tracking-[0.3em] uppercase mb-2">
            Supported By
          </p>
          <h2 className="text-xl font-bold text-white/60">
            Our Partners &amp; Sponsors
          </h2>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="flex gap-8 animate-marquee whitespace-nowrap w-max">
            {loop.map((partner, i) => {
              const card = (
                <div className="flex items-center justify-center px-8 py-4 rounded-xl border border-white/10 bg-[#0d0d0d] min-w-[160px] hover:border-ted-red/40 transition-colors duration-300">
                  <span className="text-white/40 font-bold text-sm tracking-wide hover:text-white/70 transition-colors">
                    {partner.name}
                  </span>
                </div>
              );
              return partner.href ? (
                <a key={i} target="_blank" rel="noopener noreferrer" href={partner.href}>
                  {card}
                </a>
              ) : (
                <div key={i}>{card}</div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
