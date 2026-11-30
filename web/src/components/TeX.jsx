import { useEffect, useMemo, useRef, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";

// Mathematischer Formelsatz mit KaTeX (LaTeX-Syntax).
// - Standard: HTML + MathML. Screenreader lesen die MathML-Fassung.
// - spoken: eigener deutscher Vorlesetext statt MathML (z. B. bei Spielaufgaben).
// - Breite Formeln scrollen horizontal; dann ist der Bereich per Tastatur erreichbar.
export default function TeX(props) {
  const ref = useRef(null);
  const [scrollable, setScrollable] = useState(false);
  const display = props.display === true;
  const hasSpoken = typeof props.spoken === "string";

  const html = useMemo(function () {
    let output = "htmlAndMathml";
    if (hasSpoken) {
      output = "html";
    }
    return katex.renderToString(props.tex, {
      displayMode: display,
      throwOnError: false,
      strict: "ignore",
      output: output
    });
  }, [props.tex, display, hasSpoken]);

  useEffect(function () {
    const el = ref.current;
    if (el === null || !display || typeof ResizeObserver === "undefined") {
      return undefined;
    }
    function check() {
      setScrollable(el.scrollWidth > el.clientWidth + 1);
    }
    check();
    // Container UND Formelinhalt beobachten: Die Formel wird breiter,
    // sobald die KaTeX-Schriften geladen sind, der Container aber nicht.
    const observer = new ResizeObserver(check);
    observer.observe(el);
    const inner = el.querySelector(".katex");
    if (inner !== null) {
      observer.observe(inner);
    }
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (active) {
          check();
        }
      });
    }
    return function () {
      active = false;
      observer.disconnect();
    };
  }, [html, display]);

  let className = "math-inline";
  if (display) {
    className = "math-display";
  }
  if (props.className) {
    className = className + " " + props.className;
  }

  if (hasSpoken) {
    const Tag = display ? "div" : "span";
    return (
      <Tag className={className} ref={ref} tabIndex={scrollable ? 0 : undefined} role={scrollable ? "group" : undefined} aria-label={scrollable ? "Formel, horizontal scrollbar" : undefined}>
        <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
        <span className="visually-hidden">{props.spoken}</span>
      </Tag>
    );
  }

  if (display) {
    return (
      <div
        className={className}
        ref={ref}
        tabIndex={scrollable ? 0 : undefined}
        role={scrollable ? "group" : undefined}
        aria-label={scrollable ? "Formel, horizontal scrollbar" : undefined}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
