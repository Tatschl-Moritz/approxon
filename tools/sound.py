# Klangmarke + UI-Sounds für Approxon (eigene Werke, synthetisch erzeugt).
# Klangmarke: aufsteigender D-Dur-Dreiklang (D5 – Fis5 – A5), der in zwei
# FAST gleichen Tönen endet (880 Hz und 884 Hz). Die überlagern sich zu
# einer hörbaren Schwebung mit 4 Hz – das "≈" als Klang – und lösen sich
# dann in einen reinen Ton auf.
import numpy as np, subprocess, os, wave

SR = 44100
OUT = "/home/claude/approxon/web/public/media"

def tone(freq, dur, amp=0.5, attack=0.01, release=0.25, harmonics=((1, 1.0), (2, 0.25), (3, 0.08))):
    t = np.arange(int(SR * dur)) / SR
    sig = np.zeros_like(t)
    for mult, a in harmonics:
        sig += a * np.sin(2 * np.pi * freq * mult * t)
    env = np.ones_like(t)
    a_n = int(SR * attack)
    env[:a_n] = np.linspace(0, 1, a_n)
    env *= np.exp(-t / release)
    return amp * sig * env

def place(buf, sig, start):
    i = int(SR * start)
    buf[i:i + len(sig)] += sig[: len(buf) - i]

def save(name, sig):
    sig = sig / max(1e-9, np.max(np.abs(sig))) * 0.85
    pcm = (sig * 32767).astype(np.int16)
    path = "/home/claude/build/" + name + ".wav"
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-c:a", "libmp3lame", "-b:a", "128k", os.path.join(OUT, name + ".mp3")], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", path, "-c:a", "libopus", "-b:a", "96k", os.path.join(OUT, name + ".ogg")], check=True)

# --- Klangmarke ---
total = 2.6
buf = np.zeros(int(SR * total))
place(buf, tone(587.33, 0.6, 0.45, release=0.18), 0.00)   # D5
place(buf, tone(739.99, 0.6, 0.45, release=0.18), 0.16)   # Fis5
place(buf, tone(880.00, 0.6, 0.45, release=0.18), 0.32)   # A5
# Schwebung: 880 Hz + 884 Hz, dann Auflösung
t = np.arange(int(SR * 2.0)) / SR
detune = 4.0 * np.clip(1 - t / 1.4, 0, 1)                  # Schwebung wird langsamer -> Einklang
phase2 = 2 * np.pi * np.cumsum(880 + detune) / SR
beat = 0.3 * np.sin(2 * np.pi * 880 * t) + 0.3 * np.sin(phase2)
beat += 0.06 * np.sin(2 * np.pi * 1760 * t)
env = np.minimum(1, t / 0.04) * np.exp(-t / 0.9)
place(buf, beat * env, 0.5)
fade = np.ones_like(buf); n = int(SR * 0.15); fade[-n:] = np.linspace(1, 0, n)
save("approxon-klangmarke", buf * fade)

# --- UI: richtig ---
b = np.zeros(int(SR * 0.35))
place(b, tone(880, 0.25, 0.4, release=0.08), 0)
place(b, tone(1318.5, 0.25, 0.4, release=0.1), 0.07)
save("ui-richtig", b)

# --- UI: falsch ---
b = np.zeros(int(SR * 0.4))
place(b, tone(220, 0.35, 0.5, release=0.12, harmonics=((1, 1.0), (2, 0.15))), 0)
place(b, tone(207.65, 0.35, 0.5, release=0.12, harmonics=((1, 1.0), (2, 0.15))), 0.0)
save("ui-falsch", b)
print("ok")
