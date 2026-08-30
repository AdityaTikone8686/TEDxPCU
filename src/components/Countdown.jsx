import { useEffect, useMemo, useState } from "react";

const EVENT_DATE = new Date("2026-03-18T14:00:00+05:30");

function getTimeLeft() {
  const diff = Math.max(0, EVENT_DATE.getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function Digit({ value }) {
  return (
    <span className="relative inline-flex overflow-hidden h-11 w-[0.62em] justify-center tabular-nums">
      <span
        className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out"
        style={{ transform: `translateY(0)` }}
        key={value}
      >
        {value}
      </span>
    </span>
  );
}

function TimeBlock({ value, label }) {
  const digits = String(value).padStart(2, "0").split("");
  return (
    <div className="flex items-baseline gap-1 sm:gap-2">
      <span className="flex gap-0.5 rounded bg-white/5 px-2 text-[44px] font-black leading-none text-white">
        {digits.map((d, i) => (
          <Digit key={i} value={d} />
        ))}
      </span>
      <span className="text-lg sm:text-xl md:text-2xl font-medium text-white/90">
        {label}
      </span>
    </div>
  );
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const blocks = useMemo(
    () => [
      { value: time.days, label: "D" },
      { value: time.hours, label: "H" },
      { value: time.minutes, label: "M" },
      { value: time.seconds, label: "S" },
    ],
    [time]
  );

  return (
    <section className="relative w-full min-h-[70vh] flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0d0d0d] via-black to-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] max-w-3xl aspect-square bg-ted-red/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl px-6 py-6 sm:px-10 sm:py-8 shadow-2xl max-w-[95vw] sm:max-w-max mx-6">
        <div className="text-center my-6 sm:my-10">
          <h2 className="text-white font-bold text-3xl sm:text-5xl md:text-6xl leading-tight tracking-wider">
            FINAL COUNTDOWN
          </h2>
        </div>
        <div className="flex flex-row items-baseline justify-center gap-3 sm:gap-4 md:gap-6 text-white w-full">
          {blocks.map((b) => (
            <TimeBlock key={b.label} value={b.value} label={b.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
