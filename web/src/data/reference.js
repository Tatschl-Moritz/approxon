// Nachschlagewerk für die Seite "Lernen".
// Eigene Zusammenstellung von Approxon. Formeln und Naturkonstanten sind als solche frei
// (keine Werke im Sinne des UrhG); Werte nach CODATA bzw. gerundete Schulwerte.
// Konstanten, wichtige Zahlenwerte und Größenordnungen kommen direkt aus dem Aufgaben-Generator,
// damit Lernseite und Aufgaben immer dieselben Zahlen verwenden.

import { CONSTANTS, MATH_VALUES, FERMI } from "@shared/tasks.js";
import { resultTex, unitTex, num } from "@shared/tex.js";

const R = String.raw;
const ALL = ["einstieg", "matura", "uni", "e1"];
const MUE = ["matura", "uni", "e1"];
const UE = ["uni", "e1"];
const E1 = ["e1"];

function item(name, tex, text, levels, keywords) {
  return { name: name, tex: tex, text: text || "", levels: levels || ALL, keywords: keywords || "" };
}

// Konstanten aus dem Generator (Uni-Werte gelten auch für E1)
function withE1(levels) {
  if (levels.includes("uni") && !levels.includes("e1")) {
    return levels.concat(["e1"]);
  }
  return levels;
}

const constantItems = CONSTANTS.map(function (c) {
  return item(c.name, c.sym + R` \approx ` + resultTex(c.value) + unitTex(c.unit), c.aid, withE1(c.levels));
}).concat([
  item("atomare Masseneinheit", R`1\,\mathrm{u} \approx 1{,}661 \cdot 10^{-27}\,\mathrm{kg}`, "Etwa die Masse eines Protons oder Neutrons.", UE),
  item("Dichte von Wasser", R`\rho_{\mathrm{W}} \approx 1000\,\mathrm{kg/m^3} = 1\,\mathrm{g/cm^3}`, "1 Liter Wasser wiegt 1 kg.", ALL),
  item("Dichte von Luft", R`\rho_{\mathrm{L}} \approx 1{,}2\,\mathrm{kg/m^3}`, "Bei 20 °C auf Meereshöhe.", MUE),
  item("Normdruck", R`p_0 = 1013{,}25\,\mathrm{hPa} \approx 10^{5}\,\mathrm{Pa}`, "Mittlerer Luftdruck auf Meereshöhe.", MUE),
  item("spezifische Wärmekapazität von Wasser", R`c_{\mathrm{W}} \approx 4{,}19\,\mathrm{\tfrac{kJ}{kg\,K}}`, "So viel Energie braucht 1 kg Wasser für 1 K Erwärmung.", MUE),
  item("Schmelzwärme von Eis", R`L_{\mathrm{s}} \approx 334\,\mathrm{kJ/kg}`, "", E1),
  item("Wiensche Konstante", R`b \approx 2{,}9 \cdot 10^{-3}\,\mathrm{m\,K}`, "", E1),
  item("Merkwert Photonen", R`h c \approx 1240\,\mathrm{eV\,nm}`, "Damit rechnest du Photonenenergien direkt aus der Wellenlänge.", MUE)
]);

const valueItems = MATH_VALUES.map(function (m) {
  return item(m.s.charAt(0).toUpperCase() + m.s.slice(1), m.p + R` \approx ` + num(m.v, 4), m.aid, withE1(m.levels));
});

const fermiItems = FERMI.map(function (f) {
  return item(f.q, "", f.hint, withE1(f.levels), "Fermi abschätzen");
});

export const SECTIONS = [
  {
    id: "rechenregeln",
    title: "Rechenregeln",
    area: "mathe",
    groups: [
      {
        title: "Zehnerpotenzen und Potenzen",
        items: [
          item("Multiplizieren", R`a^{m} \cdot a^{n} = a^{m+n}`, "Gleiche Basis: Exponenten addieren.", ALL, "potenz"),
          item("Dividieren", R`\dfrac{a^{m}}{a^{n}} = a^{m-n}`, "Gleiche Basis: Exponenten subtrahieren.", ALL, "potenz"),
          item("Potenz einer Potenz", R`\left(a^{m}\right)^{n} = a^{m \cdot n}`, "", ALL, "potenz"),
          item("Negative Exponenten", R`10^{-n} = \dfrac{1}{10^{n}}`, "Ein negativer Exponent bedeutet den Kehrwert.", ALL, "potenz"),
          item("Wurzeln als Potenzen", R`\sqrt[n]{a} = a^{1/n}, \qquad \sqrt{a \cdot 10^{2k}} = \sqrt{a} \cdot 10^{k}`, "Bei Zehnerpotenzen: Exponent gerade machen, dann halbieren.", MUE, "wurzel"),
          item("Wissenschaftliche Schreibweise", R`x = a \cdot 10^{n}, \quad 1 \le a < 10`, "Erst die Mantissen rechnen, dann die Zehnerpotenzen.", ALL, "potenz mantisse")
        ]
      },
      {
        title: "Kopfrechnen",
        items: [
          item("Prozent", R`p\,\% \text{ von } G = \dfrac{p}{100} \cdot G`, "10 % = durch 10 teilen; 25 % = ein Viertel.", ALL),
          item("Brüche addieren", R`\dfrac{a}{b} + \dfrac{c}{d} = \dfrac{a d + c b}{b d}`, "Auf einen gemeinsamen Nenner bringen.", ALL, "bruch"),
          item("Binomische Formeln", R`(a \pm b)^2 = a^2 \pm 2ab + b^2, \qquad (a+b)(a-b) = a^2 - b^2`, "Praktisch für Quadrate wie 49² = (50 − 1)².", ALL),
          item("Rechentricks", R`25 \cdot b = \dfrac{100\, b}{4}, \quad 99 \cdot b = 100\, b - b, \quad 11 \cdot b = 10\, b + b`, "", ALL)
        ]
      },
      {
        title: "Gleichungen und Logarithmen",
        items: [
          item("Lineare Gleichung", R`a x + b = c \;\Rightarrow\; x = \dfrac{c - b}{a}`, "Was auf einer Seite passiert, muss auch auf der anderen passieren.", ALL, "gleichung"),
          item("p-q-Formel", R`x^2 + p x + q = 0 \;\Rightarrow\; x_{1,2} = -\dfrac{p}{2} \pm \sqrt{\left(\dfrac{p}{2}\right)^2 - q}`, "Satz von Vieta: x₁ + x₂ = −p und x₁ · x₂ = q.", MUE, "quadratisch gleichung"),
          item("Logarithmus", R`a^{x} = b \;\Leftrightarrow\; x = \log_a b`, "", MUE, "log"),
          item("Logarithmengesetze", R`\lg(a b) = \lg a + \lg b, \quad \lg(a^{n}) = n \lg a`, "", MUE, "log"),
          item("Basiswechsel", R`\ln x = \ln 10 \cdot \lg x \approx 2{,}30\, \lg x`, "", UE, "log")
        ]
      }
    ]
  },
  {
    id: "werte",
    title: "Wichtige Werte",
    area: "mathe",
    groups: [
      {
        title: "Winkelfunktionen",
        items: [
          item("Sinus und Kosinus",
            R`\begin{array}{c|ccccc} \alpha & 0^{\circ} & 30^{\circ} & 45^{\circ} & 60^{\circ} & 90^{\circ} \\ \hline \sin & 0 & \tfrac{1}{2} & \tfrac{\sqrt{2}}{2} & \tfrac{\sqrt{3}}{2} & 1 \\ \cos & 1 & \tfrac{\sqrt{3}}{2} & \tfrac{\sqrt{2}}{2} & \tfrac{1}{2} & 0 \end{array}`,
            "Merkhilfe: sin = √0/2, √1/2, √2/2, √3/2, √4/2 – Kosinus genau umgekehrt.", MUE, "trigonometrie sin cos tan"),
          item("Bogenmaß", R`180^{\circ} = \pi \,\mathrm{rad}, \qquad 1\,\mathrm{rad} \approx 57{,}3^{\circ}`, "", MUE, "rad")
        ]
      },
      { title: "Zahlen zum Merken", items: valueItems }
    ]
  },
  {
    id: "analysis",
    title: "Analysis und Näherungen",
    area: "mathe",
    groups: [
      {
        title: "Ableiten und Integrieren",
        items: [
          item("Potenzregel", R`\left(a x^{n}\right)' = a\, n\, x^{n-1}`, "", MUE, "ableitung"),
          item("Wichtige Ableitungen", R`(e^{x})' = e^{x}, \quad (\ln x)' = \dfrac{1}{x}, \quad (\sin x)' = \cos x, \quad (\cos x)' = -\sin x`, "", MUE, "ableitung"),
          item("Stammfunktion einer Potenz", R`\int x^{n}\,\mathrm{d}x = \dfrac{x^{n+1}}{n+1} + C \quad (n \ne -1)`, "", MUE, "integral"),
          item("Bestimmtes Integral", R`\int_a^b f(x)\,\mathrm{d}x = F(b) - F(a)`, "", MUE, "integral")
        ]
      },
      {
        title: "Näherungen für kleine x",
        items: [
          item("Exponentialfunktion", R`e^{x} \approx 1 + x + \dfrac{x^2}{2}`, "", UE, "taylor"),
          item("Logarithmus", R`\ln(1 + x) \approx x - \dfrac{x^2}{2}`, "", UE, "taylor"),
          item("Kleine Winkel", R`\sin x \approx x, \quad \cos x \approx 1 - \dfrac{x^2}{2}, \quad \tan x \approx x`, "x im Bogenmaß.", UE, "taylor"),
          item("Binomische Näherung", R`(1 + x)^{n} \approx 1 + n x`, "", UE, "taylor"),
          item("Zweierpotenzen", R`2^{10} = 1024 \approx 10^{3}`, "", ALL, "potenz")
        ]
      },
      {
        title: "Komplexe Zahlen",
        items: [
          item("Betrag", R`\lvert a + b\mathrm{i} \rvert = \sqrt{a^2 + b^2}`, "", UE, "komplex"),
          item("Euler-Formel", R`e^{\mathrm{i}\varphi} = \cos\varphi + \mathrm{i} \sin\varphi`, "", UE, "komplex")
        ]
      }
    ]
  },
  {
    id: "vektoren-statistik",
    title: "Vektoren und Messfehler",
    area: "mathe",
    groups: [
      {
        title: "Vektorrechnung",
        items: [
          item("Betrag", R`\lvert \vec{a} \rvert = \sqrt{a_x^2 + a_y^2 + a_z^2}`, "", UE, "vektor norm"),
          item("Skalarprodukt", R`\vec{a} \cdot \vec{b} = a_x b_x + a_y b_y + a_z b_z = \lvert \vec{a} \rvert\, \lvert \vec{b} \rvert \cos\varphi`, "Null, wenn die Vektoren senkrecht stehen.", UE, "vektor"),
          item("Kreuzprodukt", R`\vec{a} \times \vec{b} = \begin{pmatrix} a_y b_z - a_z b_y \\ a_z b_x - a_x b_z \\ a_x b_y - a_y b_x \end{pmatrix}, \quad \lvert \vec{a} \times \vec{b} \rvert = \lvert \vec{a} \rvert\, \lvert \vec{b} \rvert \sin\varphi`, "Der Betrag ist die Fläche des aufgespannten Parallelogramms.", UE, "vektor")
        ]
      },
      {
        title: "Messung und Statistik",
        items: [
          item("Mittelwert", R`\bar{x} = \dfrac{1}{n} \sum_{i=1}^{n} x_i`, "", E1, "statistik"),
          item("Standardabweichung", R`s = \sqrt{\dfrac{1}{n-1} \sum_{i=1}^{n} (x_i - \bar{x})^2}`, "", E1, "statistik"),
          item("Standardfehler des Mittelwerts", R`\sigma_{\bar{x}} = \dfrac{\sigma}{\sqrt{n}}`, "Viermal so viele Messungen halbieren den Fehler.", E1, "statistik"),
          item("Fehlerfortpflanzung (Produkt, Quotient)", R`\dfrac{\Delta f}{f} = \sqrt{\left(\dfrac{\Delta a}{a}\right)^2 + \left(\dfrac{\Delta b}{b}\right)^2}`, "Für unabhängige Fehler (Gauß).", E1, "statistik fehler"),
          item("Normalverteilung", R`\pm 1\sigma: 68{,}3\,\%, \quad \pm 2\sigma: 95{,}4\,\%, \quad \pm 3\sigma: 99{,}7\,\%`, "", E1, "statistik gauß")
        ]
      }
    ]
  },
  {
    id: "einheiten",
    title: "Einheiten und Vorsätze",
    area: "physik",
    groups: [
      {
        title: "SI-Vorsätze",
        items: [
          item("Große Vorsätze", R`\mathrm{k} = 10^{3}, \quad \mathrm{M} = 10^{6}, \quad \mathrm{G} = 10^{9}, \quad \mathrm{T} = 10^{12}`, "kilo, Mega, Giga, Tera", ALL, "präfix"),
          item("Kleine Vorsätze", R`\mathrm{c} = 10^{-2}, \quad \mathrm{m} = 10^{-3}, \quad \mu = 10^{-6}, \quad \mathrm{n} = 10^{-9}, \quad \mathrm{p} = 10^{-12}`, "zenti, milli, mikro, nano, piko", ALL, "präfix")
        ]
      },
      {
        title: "Umrechnungen",
        items: [
          item("Geschwindigkeit", R`1\,\mathrm{m/s} = 3{,}6\,\mathrm{km/h}`, "", ALL),
          item("Zeit", R`1\,\mathrm{h} = 3600\,\mathrm{s}, \qquad 1\,\text{Jahr} \approx 3{,}16 \cdot 10^{7}\,\mathrm{s} \approx \pi \cdot 10^{7}\,\mathrm{s}`, "", ALL),
          item("Volumen", R`1\,\mathrm{m^3} = 1000\,\mathrm{L}, \qquad 1\,\mathrm{L} = 1\,\mathrm{dm^3}`, "", ALL),
          item("Temperatur", R`T = (t + 273{,}15)\,\mathrm{K}`, "t in °C.", MUE),
          item("Energie", R`1\,\mathrm{kWh} = 3{,}6 \cdot 10^{6}\,\mathrm{J}, \qquad 1\,\mathrm{eV} \approx 1{,}602 \cdot 10^{-19}\,\mathrm{J}`, "", MUE),
          item("Druck", R`1\,\mathrm{bar} = 10^{5}\,\mathrm{Pa} = 1000\,\mathrm{hPa}`, "", MUE),
          item("Abgeleitete Einheiten", R`1\,\mathrm{N} = 1\,\mathrm{kg\,m/s^2}, \quad 1\,\mathrm{J} = 1\,\mathrm{N\,m}, \quad 1\,\mathrm{W} = 1\,\mathrm{J/s}, \quad 1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}`, "", MUE),
          item("Lichtjahr", R`1\,\mathrm{Lj} \approx 9{,}46 \cdot 10^{15}\,\mathrm{m}`, "", UE)
        ]
      }
    ]
  },
  {
    id: "formeln",
    title: "Formeln",
    area: "physik",
    groups: [
      {
        title: "Mechanik",
        items: [
          item("Geschwindigkeit", R`v = \dfrac{s}{t}`, "", ALL),
          item("Dichte", R`\rho = \dfrac{m}{V}`, "", ALL),
          item("Newtonsches Grundgesetz", R`F = m \cdot a`, "", ALL, "kraft"),
          item("Impuls", R`p = m \cdot v`, "", ALL),
          item("Kinetische Energie", R`E_{\mathrm{kin}} = \tfrac{1}{2} m v^2`, "", MUE),
          item("Lageenergie", R`E_{\mathrm{pot}} = m g h`, "", MUE),
          item("Gleichmäßig beschleunigt", R`v = a t, \qquad s = \tfrac{1}{2} a t^2, \qquad v^2 = 2 a s`, "Aus der Ruhe gestartet.", MUE, "kinematik bremsweg freier fall"),
          item("Freier Fall", R`v = \sqrt{2 g h}, \qquad t = \sqrt{\dfrac{2h}{g}}`, "", MUE),
          item("Schiefer Wurf", R`w = \dfrac{v_0^2 \sin(2\alpha)}{g}, \qquad h_{\text{max}} = \dfrac{v_0^2 \sin^2\alpha}{2g}`, "Start und Landung auf gleicher Höhe, ohne Luftwiderstand.", E1, "kinematik"),
          item("Kreisbewegung", R`a_{\mathrm{z}} = \dfrac{v^2}{r} = \omega^2 r, \qquad \omega = 2\pi f = \dfrac{2\pi}{T}`, "", UE),
          item("Reibung", R`F_{\mathrm{R}} = \mu F_{\mathrm{N}}`, "", E1),
          item("Kraftstoß", R`\bar{F} = \dfrac{\Delta p}{\Delta t}`, "", E1, "impuls"),
          item("Inelastischer Stoß", R`v' = \dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}`, "Nur der Impuls bleibt erhalten.", E1, "stoß"),
          item("Elastischer Stoß (Körper 2 ruht)", R`v_1' = \dfrac{m_1 - m_2}{m_1 + m_2} v_1, \qquad v_2' = \dfrac{2 m_1}{m_1 + m_2} v_1`, "Impuls und Energie bleiben erhalten.", E1, "stoß"),
          item("Raketengleichung", R`\Delta v = v_{\mathrm{e}} \ln\dfrac{m_0}{m_1}`, "", E1),
          item("Fadenpendel", R`T = 2\pi \sqrt{\dfrac{l}{g}}`, "Für kleine Auslenkungen. Mit g ≈ π² gilt T ≈ 2√l.", MUE, "schwingung"),
          item("Lorentzfaktor", R`\gamma = \dfrac{1}{\sqrt{1 - v^2/c^2}}`, "", ["uni"], "relativität")
        ]
      },
      {
        title: "Gravitation",
        items: [
          item("Gravitationsgesetz", R`F = G\,\dfrac{m_1 m_2}{r^2}`, "", UE),
          item("Fallbeschleunigung in der Höhe h", R`g(h) = g_0 \left(\dfrac{R_{\mathrm{E}}}{R_{\mathrm{E}} + h}\right)^2`, "", E1),
          item("Kreisbahn", R`v = \sqrt{\dfrac{G M}{r}}`, "r vom Mittelpunkt gemessen.", E1, "satellit orbit"),
          item("Fluchtgeschwindigkeit", R`v_{\mathrm{F}} = \sqrt{\dfrac{2 G M}{R}}`, "", E1),
          item("3. Keplersches Gesetz", R`\dfrac{T^2}{a^3} = \text{const.} \;\Rightarrow\; T = T_{\mathrm{E}} \left(\dfrac{a}{a_{\mathrm{E}}}\right)^{3/2}`, "", E1, "planet"),
          item("Schwarzschildradius", R`r_{\mathrm{s}} = \dfrac{2 G M}{c^2}`, "", E1, "schwarzes loch")
        ]
      },
      {
        title: "Starre Körper",
        items: [
          item("Trägheitsmomente", R`\text{Ring: } m r^2, \quad \text{Zylinder: } \tfrac{1}{2} m r^2, \quad \text{Kugel: } \tfrac{2}{5} m r^2, \quad \text{Stab (Mitte): } \tfrac{1}{12} m l^2`, "", E1, "rotation"),
          item("Satz von Steiner", R`I = I_{\mathrm{S}} + m d^2`, "d: Abstand der Achse vom Schwerpunkt.", E1, "rotation"),
          item("Rotationsenergie und Drehimpuls", R`E_{\mathrm{rot}} = \tfrac{1}{2} I \omega^2, \qquad L = I \omega`, "", E1, "rotation"),
          item("Drehmoment", R`M = r F \sin\alpha`, "", E1, "hebel"),
          item("Rollen ohne Schlupf", R`m g h = \tfrac{1}{2} m v^2 + \tfrac{1}{2} I \omega^2, \quad \omega = \dfrac{v}{r}`, "", E1, "rotation")
        ]
      },
      {
        title: "Fluide und Festkörper",
        items: [
          item("Hydrostatischer Druck", R`p = \rho g h`, "Je 10 m Wasser etwa 1 bar.", E1, "druck"),
          item("Auftrieb", R`F_{\mathrm{A}} = \rho_{\mathrm{Fl}}\, g\, V`, "Archimedes.", E1),
          item("Kontinuitätsgleichung", R`A_1 v_1 = A_2 v_2`, "", E1, "strömung"),
          item("Bernoulli und Torricelli", R`p + \tfrac{1}{2} \rho v^2 + \rho g h = \text{const.}, \qquad v = \sqrt{2 g h}`, "", E1, "strömung"),
          item("Hookesches Gesetz", R`\sigma = \dfrac{F}{A} = E\, \varepsilon, \qquad \varepsilon = \dfrac{\Delta l}{l}`, "", E1, "elastizität"),
          item("Barometrische Höhenformel", R`p(h) = p_0\, e^{-h/H}, \quad H \approx 8\,\mathrm{km}`, "", E1, "luftdruck"),
          item("Reynoldszahl", R`\mathrm{Re} = \dfrac{\rho v d}{\eta}`, "Über etwa 2300 wird Rohrströmung turbulent.", E1, "strömung")
        ]
      },
      {
        title: "Elektrizität",
        items: [
          item("Ohmsches Gesetz", R`U = R \cdot I`, "", ALL),
          item("Elektrische Leistung", R`P = U \cdot I`, "", ALL),
          item("Kondensator", R`Q = C \cdot U`, "", MUE),
          item("Coulombkraft", R`F = k\, \dfrac{q_1 q_2}{r^2}, \quad k = \dfrac{1}{4\pi\varepsilon_0} \approx 9 \cdot 10^{9}\,\mathrm{\tfrac{N\,m^2}{C^2}}`, "", MUE),
          item("Widerstände", R`\text{Reihe: } R = R_1 + R_2, \qquad \text{parallel: } R = \dfrac{R_1 R_2}{R_1 + R_2}`, "", MUE),
          item("RC-Glied und Lorentzkraft", R`\tau = R C, \qquad F = q v B`, "", ["uni"])
        ]
      },
      {
        title: "Schwingungen und Wellen",
        items: [
          item("Wellengleichung", R`c = \lambda f`, "", MUE, "wellenlänge"),
          item("Federpendel", R`\omega = \sqrt{\dfrac{D}{m}}, \qquad T = 2\pi \sqrt{\dfrac{m}{D}}`, "", E1, "schwingung"),
          item("Saite", R`f_1 = \dfrac{c}{2L}`, "Grundschwingung.", E1),
          item("Dopplereffekt (Quelle bewegt)", R`f' = \dfrac{f}{1 \mp v/c}`, "Minus: Quelle nähert sich.", E1),
          item("Schallpegel", R`L = 10 \lg\dfrac{I}{I_0}\,\mathrm{dB}, \quad I_0 = 10^{-12}\,\mathrm{W/m^2}`, "Doppelte Intensität ≈ +3 dB.", E1, "dezibel")
        ]
      },
      {
        title: "Wärmelehre",
        items: [
          item("Wärme", R`Q = m c \Delta T`, "", MUE),
          item("Ideales Gas", R`p V = n R T`, "", MUE),
          item("Carnot-Wirkungsgrad", R`\eta = 1 - \dfrac{T_{\mathrm{k}}}{T_{\mathrm{w}}}`, "Temperaturen in Kelvin.", MUE),
          item("Längenausdehnung", R`\Delta L = \alpha L \Delta T`, "", E1),
          item("Mischtemperatur (gleicher Stoff)", R`T_{\mathrm{m}} = \dfrac{m_1 T_1 + m_2 T_2}{m_1 + m_2}`, "", E1),
          item("Isotherme Arbeit", R`W = n R T \ln\dfrac{V_2}{V_1}`, "", E1),
          item("Adiabate", R`T V^{\gamma - 1} = \text{const.}, \quad p V^{\gamma} = \text{const.}`, "Luft: γ ≈ 1,4.", E1),
          item("Teilchengeschwindigkeit", R`v_{\mathrm{rms}} = \sqrt{\dfrac{3 R T}{M}}`, "", E1, "gastheorie"),
          item("Entropie", R`\Delta S = \dfrac{Q}{T}`, "Bei konstanter Temperatur.", E1),
          item("Strahlung", R`P = \sigma A T^4, \qquad \lambda_{\text{max}} = \dfrac{b}{T}`, "Stefan-Boltzmann und Wien.", UE)
        ]
      },
      {
        title: "Quantenphysik",
        items: [
          item("Photonenenergie", R`E = h f = \dfrac{h c}{\lambda}`, "", MUE),
          item("Wasserstoffatom (Bohr)", R`E_n = -\dfrac{13{,}6\,\mathrm{eV}}{n^2}`, "", MUE),
          item("de-Broglie-Wellenlänge", R`\lambda = \dfrac{h}{p}`, "", ["uni"])
        ]
      }
    ]
  },
  {
    id: "konstanten",
    title: "Naturkonstanten und Stoffwerte",
    area: "physik",
    groups: [{ title: "", items: constantItems }]
  },
  {
    id: "groessenordnungen",
    title: "Größenordnungen für Fermi-Fragen",
    area: "physik",
    groups: [{ title: "", items: fermiItems }]
  }
];
