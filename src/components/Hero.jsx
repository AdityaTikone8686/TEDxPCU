import { motion } from "framer-motion";
import ParticleField from "./ParticleField.jsx";
import { ChevronDown } from "./Icons.jsx";

const titleParts = [
  { text: "TED", color: "text-ted-red" },
  { text: "x ", color: "text-ted-red" },
  { text: "PCU", color: "text-white" },
];

const easeOut = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.7, ease: easeOut },
  }),
};

export default function Hero({ ready }) {
  const animate = ready ? "show" : "hidden";

  return (
    <section className="relative h-screen min-h-[720px] flex flex-col items-center py-20 lg:py-16 overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <ParticleField />
      </div>

      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-[600px] bg-ted-red/10 rotate-12 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-[500px] bg-ted-red/[0.08] -rotate-12 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 mt-8">
        <div className="flex items-center justify-center leading-none">
          {titleParts.map((part, i) => (
            <motion.span
              key={part.text}
              className={`text-[clamp(4rem,15vw,12rem)] font-black tracking-tight ${part.color}`}
              initial="hidden"
              animate={animate}
              custom={0.15 + i * 0.12}
              variants={fadeUp}
            >
              {part.text}
            </motion.span>
          ))}
        </div>
      </div>

      <motion.p
        className="relative z-10 mt-6 text-white/60 text-lg md:text-xl font-medium tracking-[0.3em] uppercase"
        initial="hidden"
        animate={animate}
        custom={0.55}
        variants={fadeUp}
      >
        Ideas Worth Spreading
      </motion.p>

      <div className="relative z-10 flex flex-col items-center w-full lg:flex-row lg:justify-around lg:py-20 gap-10">
        <motion.p
          className="max-w-xl text-center text-white/40 text-sm md:text-base leading-relaxed px-6 hidden lg:block"
          initial="hidden"
          animate={animate}
          custom={0.68}
          variants={fadeUp}
        >
          An independently organized TED event at National
          <br />
          PCET's PIMPRI CHINCHWAD UNIVERSITY.
          <br />
          Bringing transformative ideas to the Pune stage.
        </motion.p>
        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial="hidden"
          animate={animate}
          custom={0.78}
          variants={fadeUp}
        >
          <a
            href="#speakers"
            className="px-8 py-3.5 bg-ted-red hover:bg-ted-redDark text-white font-bold rounded-full transition-all duration-200 text-sm tracking-wide shadow-[0_0_30px_#EB002840] hover:shadow-[0_0_50px_#EB002860]"
          >
            Speakers
          </a>
          <a
            href="/about"
            className="px-8 py-3.5 border border-white/20 hover:border-white/50 text-white/80 hover:text-white font-bold rounded-full transition-all duration-200 text-sm tracking-wide backdrop-blur-sm"
          >
            About Us
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-0 z-10 pointer-events-none flex items-center justify-center"
        initial={{ opacity: 0, y: 40 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ delay: 0.5, duration: 0.9, ease: easeOut }}
      >
        <div className="w-full max-w-4xl px-6">
          <div className="w-full sm:w-[70%] lg:w-[50%] mx-auto aspect-[16/9] rounded-t-[3rem] bg-gradient-to-b from-white/[0.06] to-transparent border-t border-x border-white/10" />
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
      >
        <span className="text-white/30 text-xs tracking-[0.2em] uppercase font-medium">
          Scroll to Explore
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-ted-red" />
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0d0d0d] to-transparent pointer-events-none" />
    </section>
  );
}
