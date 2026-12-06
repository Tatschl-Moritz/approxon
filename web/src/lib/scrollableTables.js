// Tabellen, die auf schmalen Bildschirmen seitlich scrollen, müssen per Tastatur
// erreichbar sein (WCAG 2.1.1, axe-Regel "scrollable-region-focusable").
// Diese Funktion prüft alle .table-wrap-Container: Scrollt einer, bekommt er
// tabindex="0" und als Namen den Tabellentitel; scrollt er nicht, wird das wieder entfernt.
export function watchScrollableTables(root) {
  function update() {
    root.querySelectorAll(".table-wrap").forEach(function (el) {
      const scrollable = el.scrollWidth > el.clientWidth;
      if (scrollable) {
        const caption = el.querySelector("caption");
        let label = "Tabelle";
        if (caption !== null && caption.textContent.trim() !== "") {
          label = "Tabelle: " + caption.textContent.trim();
        }
        el.setAttribute("tabindex", "0");
        el.setAttribute("role", "group");
        el.setAttribute("aria-label", label + " (seitlich scrollbar)");
      } else {
        el.removeAttribute("tabindex");
        el.removeAttribute("role");
        el.removeAttribute("aria-label");
      }
    });
  }

  update();
  // Neue Tabellen (z. B. Ranking nach dem Laden) und Größenänderungen beobachten
  const mutations = new MutationObserver(update);
  mutations.observe(root, { childList: true, subtree: true });
  window.addEventListener("resize", update);
  let active = true;
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      if (active) {
        update();
      }
    });
  }
  return function () {
    active = false;
    mutations.disconnect();
    window.removeEventListener("resize", update);
  };
}
