import { motion, useReducedMotion } from "framer-motion";

// Blendet Inhalte beim Scrollen ein.
// Bei "Bewegung reduzieren" wird der Inhalt sofort und ohne Effekt angezeigt.
export default function Reveal(props) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={props.className}>{props.children}</div>;
  }
  let delay = 0;
  if (props.delay) {
    delay = props.delay;
  }
  return (
    <motion.div
      className={props.className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: delay }}
    >
      {props.children}
    </motion.div>
  );
}
