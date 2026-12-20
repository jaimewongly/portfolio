// Elmo chaos: secret surprises hidden around the portfolio.
//  - A hello for developers in the browser console, plus elmo() to try
//  - Elmo rain: the cheat code (up up down down left right left right B A),
//    elmo() in the console, or "elmo rain" in JaimeShell
//  - A peeking Elmo if the page sits untouched for a minute
(function () {
  const heads = [1, 2, 4, 5, 6, 7, 8, 9].map((n) => `images/elmoabout${n}.png`);
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Elmo rain ----
  let raining = false;
  function elmoRain() {
    if (raining) return;
    raining = true;
    const count = calm ? 12 : 45;
    for (let i = 0; i < count; i++) {
      const img = document.createElement("img");
      img.src = heads[i % heads.length];
      img.alt = "";
      img.className = "elmo-drop";
      const size = 50 + Math.random() * 70;
      img.style.width = img.style.height = size + "px";
      img.style.left = Math.random() * 100 + "vw";
      img.style.setProperty("--spin", (Math.random() * 720 - 360).toFixed(0) + "deg");
      img.style.animationDuration = (calm ? 4 : 2.2 + Math.random() * 2.5) + "s";
      img.style.animationDelay = (Math.random() * 2.5).toFixed(2) + "s";
      img.addEventListener("animationend", () => img.remove());
      document.body.appendChild(img);
    }
    setTimeout(() => (raining = false), 6000);
  }
  window.elmoRain = elmoRain;

  // ---- The cheat code ----
  const code = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft",
    "arrowright", "arrowleft", "arrowright", "b", "a"];
  let pos = 0;
  document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();
    pos = key === code[pos] ? pos + 1 : key === code[0] ? 1 : 0;
    if (pos === code.length) {
      pos = 0;
      elmoRain();
    }
  });

  // ---- A hello for anyone who opens the developer tools ----
  window.elmo = function () {
    elmoRain();
    return "Elmo loves you!";
  };
  console.log(
    "%c\n" +
      "      .-\"\"\"-.\n" +
      "     / o   o \\\n" +
      "    |    O    |    Elmo sees you inspecting the code.\n" +
      "     \\  '-'  /     Elmo approves.\n" +
      "      '-...-'\n" +
      "\n" +
      "Hi! I'm Jaime, and I made this site. Thanks for poking around.\n" +
      "Try typing  elmo()  and pressing Enter.\n",
    "color:#e0312b;font-family:monospace;font-size:13px;line-height:1.3"
  );

  // ---- The peeking Elmo ----
  const peek = document.createElement("img");
  peek.src = "images/elmo-peek-2.png";
  peek.alt = "";
  peek.className = "elmo-peek";
  peek.setAttribute("aria-hidden", "true");
  document.body.appendChild(peek);
  let idle;
  let holdUntil = 0; // a hover-triggered peek isn't cancelled by that same mouse movement
  function wake() {
    if (Date.now() < holdUntil) return;
    peek.classList.remove("peeking");
    clearTimeout(idle);
    idle = setTimeout(() => peek.classList.add("peeking"), 60000);
  }
  ["mousemove", "keydown", "scroll", "touchstart", "click"].forEach((ev) =>
    window.addEventListener(ev, wake, { passive: true })
  );
  wake();

  // The little eyes on the Future Stuff card: hover (or tap) and Elmo peeks
  const eyes = document.querySelector(".peek-trigger");
  if (eyes) {
    const show = () => {
      holdUntil = Date.now() + 2500;
      peek.classList.add("peeking");
      setTimeout(() => {
        holdUntil = 0;
        peek.classList.remove("peeking");
      }, 2500);
    };
    eyes.addEventListener("mouseenter", show);
    eyes.addEventListener("focus", show);
    eyes.addEventListener("click", show);
  }
})();
