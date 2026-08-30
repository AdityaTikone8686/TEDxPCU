import { useEffect, useRef, useState } from "react";
import { SCHEDULE } from "../data/schedule.js";
import { Users, Mic, Coffee, Music, Clock, MapPin } from "./Icons.jsx";

const ICONS = { users: Users, mic: Mic, coffee: Coffee, music: Music };

function ScheduleCard({ item, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const Icon = ICONS[item.icon] ?? Mic;
  const isRed = item.variant === "red";

  useEffect(() => {
    const el = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative w-full rounded-[24px] overflow-hidden border backdrop-blur-md transition-all duration-700 ease-out ${
        isRed
          ? "bg-gradient-to-br from-red-950/40 to-black/80 border-red-900/50"
          : "bg-gradient-to-br from-neutral-900/60 to-black/80 border-neutral-800"
      } ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{ transitionDelay: `${Math.min(index, 6) * 40}ms` }}
    >
      <div className="w-full h-full p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 relative">
        <div className="md:w-1/3 flex flex-col items-start gap-3 z-10">
          <div className="p-4 bg-black/40 rounded-2xl border border-white/5 backdrop-blur-sm">
            <Icon
              width={32}
              height={32}
              className={isRed ? "text-red-500" : "text-neutral-400"}
            />
          </div>
          <div className="flex items-center gap-2 text-neutral-300 font-medium text-lg mt-2">
            <Clock width={18} height={18} className="text-red-500" />
            <span>{item.time}</span>
          </div>
        </div>
        <div className="md:w-2/3 flex flex-col items-start border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-10 z-10">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 tracking-tight">
            {item.title}
          </h3>
          <div className="flex items-center gap-2 text-red-400 mb-4 font-medium">
            <MapPin />
            <span>{item.location}</span>
          </div>
          <p className="text-neutral-400 text-lg leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="relative w-full bg-black py-24 sm:py-32 overflow-hidden flex flex-col items-center justify-center"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] max-w-4xl h-[500px] bg-red-900/20 blur-[120px] rounded-full opacity-50 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 mb-16 text-center">
        <p className="text-red-500 font-semibold tracking-wide uppercase text-sm mb-2">
          Timeline
        </p>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
          Event Schedule
        </h2>
        <p className="mt-6 text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto">
          A full day of inspiration, networking, and transformative ideas.
          Plan your day with our comprehensive event timeline.
        </p>
      </div>

      <div className="relative w-full max-w-3xl mx-auto px-4 md:px-0">
        <div className="flex flex-col gap-6">
          {SCHEDULE.map((item, i) => (
            <ScheduleCard key={`${item.title}-${item.time}`} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
