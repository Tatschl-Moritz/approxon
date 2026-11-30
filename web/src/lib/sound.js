// Sounds sind standardmäßig AUS (WCAG 1.4.2: kein automatisch abgespieltes Audio).
import { load, save } from "./storage.js";

const cache = {};

export function soundEnabled() {
  return load("sound", false) === true;
}

export function setSoundEnabled(value) {
  save("sound", value);
}

export function play(name) {
  if (!soundEnabled()) {
    return;
  }
  let audio = cache[name];
  if (audio === undefined) {
    audio = new Audio("/media/" + name + ".mp3");
    audio.volume = 0.5;
    cache[name] = audio;
  }
  audio.currentTime = 0;
  audio.play().catch(function () {
    // Autoplay blockiert – kein Problem
  });
}
