import React, { useEffect, useRef, useState, useCallback } from "react";

/**
 * TEDx NITC INTRO
 *
 * Animation:
 * 1. Particles fly in
 * 2. Particles form TEDx NITC
 * 3. Smooth solid TEDx NITC fades in over the particles
 * 4. Solid logo holds
 * 5. Logo disperses into particles
 * 6. Flash
 * 7. Bokeh
 * 8. Black
 * 9. Real website appears
 */

const PHASE_DURATIONS = {
  converge: 1700,
  hold: 1000,
  disperse: 900,
  flash: 370,
  bokeh: 330,
  dark: 630,
};

const T_CONVERGE = PHASE_DURATIONS.converge;

const T_HOLD =
  T_CONVERGE +
  PHASE_DURATIONS.hold;

const T_DISPERSE =
  T_HOLD +
  PHASE_DURATIONS.disperse;

const T_FLASH =
  T_DISPERSE +
  PHASE_DURATIONS.flash;

const T_BOKEH =
  T_FLASH +
  PHASE_DURATIONS.bokeh;

const T_DARK =
  T_BOKEH +
  PHASE_DURATIONS.dark;

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInCubic(t) {
  return t * t * t;
}

function easeInOutCubic(t) {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp01(t) {
  return Math.max(0, Math.min(1, t));
}

function hexToRgba(hex, alpha) {
  const v = hex.replace("#", "");

  const r = parseInt(v.substring(0, 2), 16);
  const g = parseInt(v.substring(2, 4), 16);
  const b = parseInt(v.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ---------------------------------------------------------
   TEXT GEOMETRY
--------------------------------------------------------- */

function getTextLayout(width, height, title1, title2) {
  const fontSize = Math.max(
    42,
    Math.min(width * 0.105, 150)
  );

  const font = `900 ${fontSize}px Arial, "Helvetica Neue", sans-serif`;

  const temp = document.createElement("canvas");
  const ctx = temp.getContext("2d");

  ctx.font = font;

  const gap = fontSize * 0.12;

  const w1 = ctx.measureText(title1).width;
  const w2 = ctx.measureText(title2).width;

  const totalWidth = w1 + gap + w2;

  const startX = (width - totalWidth) / 2;

  const centerY = height * 0.46;

  return {
    font,
    fontSize,
    gap,
    w1,
    w2,
    totalWidth,
    startX,
    centerY,
  };
}

/* ---------------------------------------------------------
   PARTICLE TARGETS
--------------------------------------------------------- */

function buildTextPoints(
  width,
  height,
  title1,
  title2,
  accentColor
) {
  const offscreen = document.createElement("canvas");

  offscreen.width = width;
  offscreen.height = height;

  const ctx = offscreen.getContext("2d");

  ctx.clearRect(0, 0, width, height);

  const layout = getTextLayout(
    width,
    height,
    title1,
    title2
  );

  ctx.font = layout.font;
  ctx.textBaseline = "middle";

  /* TEDx */

  ctx.fillStyle = accentColor;

  ctx.fillText(
    title1,
    layout.startX,
    layout.centerY
  );

  /* NITC */

  ctx.fillStyle = "#ffffff";

  ctx.fillText(
    title2,
    layout.startX + layout.w1 + layout.gap,
    layout.centerY
  );

  const image = ctx.getImageData(
    0,
    0,
    width,
    height
  );

  const data = image.data;

  /*
   * Smaller step = more particles.
   *
   * 2 gives a much denser logo than 3.
   */

  const step = width > 1400 ? 3 : 2;

  const points = [];

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const index = (y * width + x) * 4;

      const alpha = data[index + 3];

      if (alpha > 100) {
        points.push({
          x,
          y,
          r: data[index],
          g: data[index + 1],
          b: data[index + 2],
        });
      }
    }
  }

  /*
   * Performance limit.
   */

  const MAX_PARTICLES = 12000;

  if (points.length <= MAX_PARTICLES) {
    return points;
  }

  const result = [];

  const stepSize =
    points.length / MAX_PARTICLES;

  for (
    let i = 0;
    i < points.length;
    i += stepSize
  ) {
    result.push(
      points[Math.floor(i)]
    );
  }

  return result;
}

/* ---------------------------------------------------------
   PARTICLES
--------------------------------------------------------- */

function makeParticle(
  target,
  width,
  height
) {
  const angle =
    Math.random() *
    Math.PI *
    2;

  const distance =
    Math.max(width, height) *
    (0.5 + Math.random() * 0.7);

  const startX =
    Math.random() * width;

  const startY =
    Math.random() * height;

  return {
    target,

    sx: startX,
    sy: startY,

    x: startX,
    y: startY,

    delay:
      Math.random() * 0.25,

    duration:
      0.75 +
      Math.random() * 0.3,

    ex:
      target.x +
      Math.cos(angle) *
        distance,

    ey:
      target.y +
      Math.sin(angle) *
        distance,
  };
}

/* ---------------------------------------------------------
   BOKEH
--------------------------------------------------------- */

function buildBokeh(
  width,
  height,
  accentColor
) {
  const circles = [];

  for (let i = 0; i < 9; i++) {
    circles.push({
      x: Math.random() * width,

      y: Math.random() * height,

      r:
        Math.min(width, height) *
        (0.08 + Math.random() * 0.18),

      tone:
        i % 3 === 0
          ? accentColor
          : i % 3 === 1
          ? "#ffffff"
          : "#bdbdbd",
    });
  }

  return circles;
}

/* ---------------------------------------------------------
   SPARKLES
--------------------------------------------------------- */

function buildSparkles(
  width,
  height
) {
  const dots = [];

  for (let i = 0; i < 70; i++) {
    dots.push({
      x: Math.random() * width,

      y: Math.random() * height,

      r:
        0.6 +
        Math.random() * 1.4,

      seed:
        Math.random() * 1000,
    });
  }

  return dots;
}

/* =========================================================
   COMPONENT
========================================================= */

export default function TedxIntro({
  children,

  title1 = "TEDx",

  title2 = "PCU",

  accentColor = "#E62B1E",

  skippable = true,

  onComplete,
}) {
  const canvasRef =
    useRef(null);

  const rafRef =
    useRef(null);

  const startRef =
    useRef(null);

  const sceneRef =
    useRef({
      particles: [],
      bokeh: [],
      sparkles: [],
      w: 0,
      h: 0,
    });

  const [done, setDone] =
    useState(false);

  /* -------------------------------------------------------
     FINISH
  ------------------------------------------------------- */

  const finish = useCallback(() => {
    setDone((alreadyDone) => {
      if (alreadyDone) {
        return true;
      }

      if (onComplete) {
        onComplete();
      }

      return true;
    });
  }, [onComplete]);

  /* -------------------------------------------------------
     ANIMATION
  ------------------------------------------------------- */

  useEffect(() => {
    if (done) {
      return undefined;
    }

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

    if (reduceMotion) {
      finish();
      return undefined;
    }

    const canvas =
      canvasRef.current;

    if (!canvas) {
      return undefined;
    }

    const ctx =
      canvas.getContext("2d");

    /* -----------------------------------------------------
       SETUP
    ----------------------------------------------------- */

    function setup() {
      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      const width =
        window.innerWidth;

      const height =
        window.innerHeight;

      canvas.width =
        width * dpr;

      canvas.height =
        height * dpr;

      canvas.style.width =
        `${width}px`;

      canvas.style.height =
        `${height}px`;

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );

      const points =
        buildTextPoints(
          width,
          height,
          title1,
          title2,
          accentColor
        );

      sceneRef.current = {
        w: width,
        h: height,

        particles:
          points.map((point) =>
            makeParticle(
              point,
              width,
              height
            )
          ),

        bokeh:
          buildBokeh(
            width,
            height,
            accentColor
          ),

        sparkles:
          buildSparkles(
            width,
            height
          ),
      };
    }

    setup();

    /* -----------------------------------------------------
       BACKGROUND
    ----------------------------------------------------- */

    function drawBackground() {
      const {
        w,
        h,
      } = sceneRef.current;

      ctx.fillStyle = "#000000";

      ctx.fillRect(
        0,
        0,
        w,
        h
      );
    }

    /* -----------------------------------------------------
       PARTICLE CONVERGENCE
    ----------------------------------------------------- */

    function drawConverge(elapsed) {
        const {
          particles,
        } = sceneRef.current;

        const seconds = elapsed / 1000;

        for (const p of particles) {
          const local = clamp01(
            (seconds - p.delay) /
              p.duration
          );

          if (local <= 0) {
            continue;
          }

          const eased =
            easeOutCubic(local);

          const x = lerp(
            p.sx,
            p.target.x,
            eased
          );

          const y = lerp(
            p.sy,
            p.target.y,
            eased
          );

          ctx.fillStyle =
            `rgba(${p.target.r},${p.target.g},${p.target.b},1)`;

          ctx.beginPath();

          ctx.arc(
            x,
            y,
            1.35,
            0,
            Math.PI * 2
          );

          ctx.fill();
        }

        /*
        * IMPORTANT
        *
        * Start introducing the clean solid logo
        * BEFORE the particles completely finish.
        *
        * This prevents the viewer from ever seeing
        * a fully formed dotted/grid TEDx logo.
        */

        const SOLID_START = 1150;

        const solidProgress =
          clamp01(
            (elapsed - SOLID_START) /
              (T_CONVERGE - SOLID_START)
          );

        const solidAlpha =
          easeInOutCubic(
            solidProgress
          );

        if (solidAlpha > 0) {
          drawSolidLogo(
            solidAlpha
          );
        }
      }

    /* -----------------------------------------------------
       SOLID LOGO
    ----------------------------------------------------- */

    function drawSolidLogo(
      alpha = 1
    ) {
      const {
        w,
        h,
      } = sceneRef.current;

      const layout =
        getTextLayout(
          w,
          h,
          title1,
          title2
        );

      ctx.save();

      ctx.globalAlpha =
        alpha;

      ctx.font =
        layout.font;

      ctx.textBaseline =
        "middle";

      /*
       * TEDx
       */

      ctx.fillStyle =
        accentColor;

      ctx.fillText(
        title1,
        layout.startX,
        layout.centerY
      );

      /*
       * NITC
       */

      ctx.fillStyle =
        "#FFFFFF";

      ctx.fillText(
        title2,
        layout.startX +
          layout.w1 +
          layout.gap,
        layout.centerY
      );

      ctx.restore();
    }

    /* -----------------------------------------------------
       SOLID REVEAL
    ----------------------------------------------------- */

    function drawSolidReveal(
      elapsed
    ) {
      /*
       * First draw the particles
       * completely assembled.
       */

      drawConverge(
        T_CONVERGE
      );

      /*
       * Then smoothly fade the
       * clean vector-like text
       * over them.
       *
       * This eliminates the visible
       * pixel/square stage.
       */

      const local =
        clamp01(
          (elapsed -
            T_CONVERGE) /
            PHASE_DURATIONS.solidReveal
        );

      const eased =
        easeInOutCubic(local);

      drawSolidLogo(
        eased
      );
    }

    /* -----------------------------------------------------
       SOLID HOLD
    ----------------------------------------------------- */

    function drawHold() {
      drawSolidLogo(1);
    }

    /* -----------------------------------------------------
       DISPERSE
    ----------------------------------------------------- */

    function drawDisperse(
      elapsed
    ) {
      const {
        particles,
      } = sceneRef.current;

      const local =
        clamp01(
          (elapsed - T_HOLD) /
            PHASE_DURATIONS.disperse
        );

      const eased =
        easeInCubic(local);

      /*
       * Fade solid logo out
       * while particles explode.
       */

      const solidFade =
        1 -
        easeOutCubic(
          local
        );

      drawSolidLogo(
        solidFade
      );

      for (const p of particles) {
        const x =
          lerp(
            p.target.x,
            p.ex,
            eased
          );

        const y =
          lerp(
            p.target.y,
            p.ey,
            eased
          );

        const alpha =
          1 -
          eased * 0.3;

        ctx.fillStyle =
          `rgba(${p.target.r},${p.target.g},${p.target.b},${alpha})`;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            1.35,
            0,
            Math.PI * 2
          );
        ctx.fill();
      }
    }

    /* -----------------------------------------------------
       FLASH
    ----------------------------------------------------- */

    function drawFlash(
      elapsed
    ) {
      const {
        w,
        h,
      } = sceneRef.current;

      drawDisperse(
        T_HOLD +
          PHASE_DURATIONS.disperse
      );

      const local =
        clamp01(
          (elapsed -
            T_DISPERSE) /
            PHASE_DURATIONS.flash
        );

      ctx.fillStyle =
        `rgba(255,255,255,${local})`;

      ctx.fillRect(
        0,
        0,
        w,
        h
      );
    }

    /* -----------------------------------------------------
       BOKEH
    ----------------------------------------------------- */

    function drawBokeh(
      elapsed
    ) {
      const {
        w,
        h,
        bokeh,
      } = sceneRef.current;

      const local =
        clamp01(
          (elapsed -
            T_FLASH) /
            PHASE_DURATIONS.bokeh
        );

      ctx.fillStyle =
        `rgba(255,255,255,${1 - local})`;

      ctx.fillRect(
        0,
        0,
        w,
        h
      );

      const intensity =
        Math.sin(
          local * Math.PI
        );

      for (const circle of bokeh) {
        const gradient =
          ctx.createRadialGradient(
            circle.x,
            circle.y,
            0,
            circle.x,
            circle.y,
            circle.r
          );

        gradient.addColorStop(
          0,
          hexToRgba(
            circle.tone,
            0.55 *
              intensity
          )
        );

        gradient.addColorStop(
          1,
          hexToRgba(
            circle.tone,
            0
          )
        );

        ctx.fillStyle =
          gradient;

        ctx.beginPath();

        ctx.arc(
          circle.x,
          circle.y,
          circle.r,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }
    }

    /* -----------------------------------------------------
       DARK
    ----------------------------------------------------- */

    function drawDark(
      elapsed
    ) {
      const {
        sparkles,
      } = sceneRef.current;

      const local =
        clamp01(
          (elapsed -
            T_BOKEH) /
            PHASE_DURATIONS.dark
        );

      const fade =
        1 - local;

      for (const sparkle of sparkles) {
        const twinkle =
          0.3 +
          0.7 *
            Math.abs(
              Math.sin(
                elapsed / 260 +
                  sparkle.seed
              )
            );

        ctx.fillStyle =
          `rgba(255,255,255,${twinkle * fade * 0.8})`;

        ctx.beginPath();

        ctx.arc(
          sparkle.x,
          sparkle.y,
          sparkle.r,
          0,
          Math.PI * 2
        );

        ctx.fill();
      }
    }

    /* -----------------------------------------------------
       FRAME
    ----------------------------------------------------- */

    function frame(timestamp) {
      if (
        startRef.current === null
      ) {
        startRef.current =
          timestamp;
      }

      const elapsed =
        timestamp -
        startRef.current;

      const {
        w,
        h,
      } = sceneRef.current;

      ctx.clearRect(
        0,
        0,
        w,
        h
      );

      drawBackground();

      if (
        elapsed <= T_CONVERGE
      ) {
        drawConverge(
          elapsed
        );
      } else if (
        elapsed <= T_HOLD
      ) {
        drawHold();
      } else if (
        elapsed <= T_DISPERSE
      ) {
        drawDisperse(
          elapsed
        );
      } else if (
        elapsed <= T_FLASH
      ) {
        drawFlash(
          elapsed
        );
      } else if (
        elapsed <= T_BOKEH
      ) {
        drawBokeh(
          elapsed
        );
      } else if (
        elapsed <= T_DARK
      ) {
        drawDark(
          elapsed
        );
      } else {
        finish();
        return;
      }

      rafRef.current =
        requestAnimationFrame(
          frame
        );
    }

    window.addEventListener(
      "resize",
      setup
    );

    rafRef.current =
      requestAnimationFrame(
        frame
      );

    return () => {
      cancelAnimationFrame(
        rafRef.current
      );

      window.removeEventListener(
        "resize",
        setup
      );
    };
  }, [
    done,
    title1,
    title2,
    accentColor,
    finish,
  ]);

  /* -------------------------------------------------------
     RENDER
  ------------------------------------------------------- */

  return (
    <>
      {/* Website stays mounted underneath */}
      {children}

      {!done && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "#000",
          }}
        >
          <canvas
            ref={canvasRef}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "block",
            }}
          />

          {skippable && (
            <button
              onClick={finish}
              style={{
                position: "absolute",
                bottom: 28,
                right: 28,

                padding:
                  "8px 18px",

                borderRadius:
                  999,

                background:
                  "rgba(255,255,255,0.08)",

                color:
                  "rgba(255,255,255,0.7)",

                border:
                  "1px solid rgba(255,255,255,0.25)",

                font:
                  "600 13px/1 Arial, sans-serif",

                letterSpacing:
                  "0.05em",

                textTransform:
                  "uppercase",

                cursor:
                  "pointer",
              }}
            >
              Skip
            </button>
          )}
        </div>
      )}
    </>
  );
}