import { motion } from "framer-motion";

const letters = ["T", "E", "D", "x", "PCU"];

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.6,
          ease: [0.65, 0, 0.35, 1],
        },
      }}
    >
      {/* TEDx PCUPune */}
      <div className="flex items-baseline">
        {letters.map((ch, i) => (
          <motion.span
            key={i}
            className={`font-black tracking-tight ${
              ch === "PCU"
                ? "text-white"
                : "text-[#E62B1E]"
            } ${
              ch === "PCU"
                ? "ml-3 text-4xl sm:text-6xl"
                : "text-4xl sm:text-6xl"
            }`}
            initial={{
              opacity: 0,
              y: 24,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.15 + i * 0.09,
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      {/* Loading line */}
      <motion.div
        className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10 sm:w-56"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.55,
          duration: 0.3,
        }}
      >
        <motion.div
          className="h-full bg-[#E62B1E]"
          initial={{
            x: "-100%",
          }}
          animate={{
            x: "0%",
          }}
          transition={{
            delay: 0.65,
            duration: 0.9,
            ease: [0.65, 0, 0.35, 1],
          }}
        />
      </motion.div>

      {/* Subtitle */}
      <motion.p
        className="mt-4 text-[11px] uppercase tracking-[0.3em] text-white/30"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.75,
          duration: 0.4,
        }}
      >
        Ideas Worth Spreading
      </motion.p>
    </motion.div>
  );
}

