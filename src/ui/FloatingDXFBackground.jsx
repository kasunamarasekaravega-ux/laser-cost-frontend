import { motion } from "framer-motion";

const SHAPES = [
  { id: 1, size: 240, left: "8%", top: "18%", drift: 14, dur: 18, rot: 120 },
  { id: 2, size: 170, left: "72%", top: "30%", drift: 10, dur: 22, rot: -160 },
  { id: 3, size: 280, left: "38%", top: "74%", drift: 16, dur: 26, rot: 200 },
];

function DXFShape() {
  return (
    <>
      <path
        d="M12 20 L86 14 L92 62 L58 90 L18 76 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M22 30 L78 26 L84 58 L54 82 L26 70 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.7"
      />
      <circle cx="28" cy="40" r="2.2" fill="none" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="68" cy="36" r="2.2" fill="none" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="50" cy="64" r="2.2" fill="none" stroke="currentColor" strokeWidth="0.7" />
    </>
  );
}

export default function FloatingDXFBackground() {
  return (
    <div className="fixed inset-0 z-[1] overflow-hidden pointer-events-none">
      {SHAPES.map((s) => (
        <motion.svg
          key={s.id}
          width={s.size}
          height={s.size}
          viewBox="0 0 100 100"
          className="absolute text-cyan-300 opacity-20"
          style={{ left: s.left, top: s.top }}
          initial={{ y: 0, rotate: 0 }}
          animate={{ y: [0, -s.drift, 0], rotate: [0, s.rot] }}
          transition={{ duration: s.dur, repeat: Infinity, ease: "easeInOut" }}
        >
          <DXFShape />
        </motion.svg>
      ))}
    </div>
  );
}
