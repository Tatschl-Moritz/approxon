import { motion } from "framer-motion";
import { useId } from "react";

// Bildzeichen von Approxon: zwei Wellen (≈) + Teilchen.
// Gleiche Geometrie wie /media/approxon-bildzeichen.svg (siehe tools/brand.py).

function wavePath(cy) {
  const points = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64;
    const x = 8 + 42 * t;
    const y = cy - 6 * Math.sin(2 * Math.PI * t);
    points.push(x.toFixed(2) + " " + y.toFixed(2));
  }
  return "M" + points.join(" L");
}

const UPPER = wavePath(25);
const LOWER = wavePath(41);

export default function Logo(props) {
  const gradientId = useId();
  let animate = false;
  if (props.animate === true) {
    animate = true;
  }

  let initialPath = { pathLength: 1 };
  let initialDot = { scale: 1 };
  if (animate) {
    initialPath = { pathLength: 0 };
    initialDot = { scale: 0 };
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={props.className}>
      <defs>
        <linearGradient id={gradientId} x1="8" y1="0" x2="56" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5eead4" />
          <stop offset="1" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
      <motion.path
        d={UPPER}
        fill="none"
        stroke={"url(#" + gradientId + ")"}
        strokeWidth="5"
        strokeLinecap="round"
        initial={initialPath}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      <motion.path
        d={LOWER}
        fill="none"
        stroke={"url(#" + gradientId + ")"}
        strokeWidth="5"
        strokeLinecap="round"
        initial={initialPath}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.25 }}
      />
      <motion.circle
        cx="55.5"
        cy="25"
        r="5"
        fill="#a78bfa"
        initial={initialDot}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.9 }}
        style={{ transformOrigin: "55.5px 25px" }}
      />
    </svg>
  );
}
