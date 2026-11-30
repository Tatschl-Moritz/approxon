import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { trackPageview } from "../lib/consent.js";

// Gemeinsamer Rahmen für jede Seite:
// - eindeutiger Seitentitel (WCAG 2.4.2)
// - Fokus auf die Überschrift nach Seitenwechsel (Screenreader bekommen den Wechsel mit)
// - sanfte Einblend-Animation (wird bei "Bewegung reduzieren" abgeschaltet)

let firstRender = true;

export default function Page(props) {
  const headingRef = useRef(null);

  useEffect(function () {
    document.title = props.title + " – Approxon";
    trackPageview(window.location.pathname);
    if (firstRender) {
      firstRender = false;
      return;
    }
    if (headingRef.current !== null) {
      headingRef.current.focus();
    }
  }, [props.title]);

  let eyebrow = null;
  if (props.eyebrow) {
    eyebrow = <span className="eyebrow">{props.eyebrow}</span>;
  }
  // Startseite: eigener Kopfbereich statt Eyebrow
  if (props.before) {
    eyebrow = props.before;
  }
  let lead = null;
  if (props.lead) {
    lead = <p className="lead">{props.lead}</p>;
  }
  let heading = props.heading;
  if (heading === undefined) {
    heading = props.title;
  }

  return (
    <motion.div
      className="container"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {eyebrow}
      <h1 ref={headingRef} tabIndex={-1} className={props.headingClassName}>{heading}</h1>
      {lead}
      {props.children}
    </motion.div>
  );
}
