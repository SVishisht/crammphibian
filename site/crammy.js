// Crammy on the landing page: blink now and then, perk up on hover, give a tip on click.
(() => {
  const btn = document.getElementById("frog");
  const img = document.getElementById("frog-img");
  const bubble = document.getElementById("bubble");
  if (!btn) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tips = [
    "Ask follow-ups like “why?” or “give an example”. I remember the last few turns.",
    "Open Sources under an answer to see the exact passages it used.",
    "Use Files to use to focus on one lecture.",
    "Quiz yourself before re-reading. Retrieval beats highlighting!",
    "Export flashcards to Anki and review a few every day.",
    "Search-only mode jumps straight to the right slide, no AI needed.",
    "Small models can slip. Always check the cited page.",
    "Ribbit. That's frog for “take a break and drink some water”.",
  ];
  let i = 0, pokes = 0, base = "idle", timer;
  const show = (f) => { img.src = `frog/${f}.png`; };
  const settle = (ms) => { clearTimeout(timer); timer = setTimeout(() => show(base), ms); };

  btn.addEventListener("mouseenter", () => { show("happy"); });
  btn.addEventListener("mouseleave", () => { show(base); });
  btn.addEventListener("click", () => {
    pokes++;
    if (pokes % 7 === 0) {
      bubble.textContent = "Okay okay, I'm awake! Hehe, that tickles.";
      show("happy");
    } else {
      bubble.textContent = tips[i++ % tips.length];
      show("talk");
      if (!still) setTimeout(() => show("idle"), 160), setTimeout(() => show("talk"), 320);
    }
    settle(700);
  });

  if (!still) {
    setInterval(() => {
      if (img.src.endsWith(`${base}.png`)) { show("blink"); setTimeout(() => show(base), 140); }
    }, 3800);
  }
})();
