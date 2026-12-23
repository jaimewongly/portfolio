const cards = document.querySelectorAll(".card");
const songs = [
  "assets/track1.mp3",
  "assets/track2.mp3",
  "assets/track3.mp3",
  "assets/track4.mp3",
];

// Switch Theme cycles through these; the gold frames (and the photo side of
// the flip tiles) belong to the gallery theme
const themes = ["scrapbook", "arcade", "gallery"];
let themeIndex = 0;

function toggleTheme() {
  const wasGallery = themes[themeIndex] === "gallery";
  document.body.classList.remove("theme-" + themes[themeIndex]);
  themeIndex = (themeIndex + 1) % themes.length;
  document.body.classList.add("theme-" + themes[themeIndex]);
  const isGallery = themes[themeIndex] === "gallery";
  if (wasGallery !== isGallery) {
    toggleFrameEffect();
    flipAllTiles();
  }
}

function toggleWallpaper() {
  document.body.classList.toggle("wallpaper");
}

function toggleFrameEffect() {
  cards.forEach((card) => {
    card.classList.toggle("outer-frame");
  });
  // card1 gets card-frame-1, card2 gets card-frame-2, and so on
  for (let i = 1; i <= 9; i++) {
    document.getElementById("card" + i).classList.toggle("card-frame-" + i);
  }
}

function flipAllTiles() {
  document.querySelectorAll(".flip-container").forEach(flipCard);
}

function changeSong() {
  const music = document.getElementById("background-music");
  const currentSong = music.getAttribute("src");
  let currentIndex = songs.indexOf(currentSong);
  let nextIndex = (currentIndex + 1) % songs.length;
  music.src = songs[nextIndex];
  music.play();
}

const input = document.getElementById("command");
// Focus the terminal on bigger screens only: on phones it would pop the
// keyboard and jump the page past About Me.
if (window.matchMedia("(min-width: 601px)").matches) {
  input.focus({ preventScroll: true });
}
const output = document.getElementById("output");

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    const cmd = input.value.trim();
    input.value = "";
    handleCommand(cmd);
  }
});

function handleCommand(cmd) {
  let response = "";
  switch (cmd.toLowerCase()) {
    case "help":
      response = "Available commands: help, whoami, games, joke, elmo overload, hint<br>(psst... there are secret ones too)";
      break;
    case "whoami":
      response =
        "Name: Jaime | Bug Catcher | Marathon Completer | Favourite movie: The Thing (1982)";
      break;
    case "games":
      response = listGames();
      break;
    case "sudo elmo":
      response = "Elmo does not need your permission.";
      break;
    case "elmo rain":
      response = "Forecast: 100% chance of Elmo.";
      if (window.elmoRain) window.elmoRain();
      break;
    case "hint":
      response = elmoHints[hintIndex++ % elmoHints.length];
      break;
    case "joke":
      response =
        "A slice of apple pie costs $2.50 in Jamaica, $3.75 in Bermuda, and $3 in the Bahamas. Those are the pie-rates of the Caribbean.";
      break;
    case "elmo overload":
      response = "WARNING: Too much Elmo... initiating meltdown.";
      triggerJumpscare();
      break;
    default:
      response = "Unknown command. Type 'help' for options.";
  }
  output.innerHTML += `<br>$ ${cmd}<br>${response}`;
}

// Lists every playable project on the page (cards with a "Play it here!"
// link outside the Early work section), so new games show up automatically.
const elmoHints = [
  "Hint 1/4: Elmo has admin rights around here. Try asking him nicely... with sudo.",
  "Hint 2/4: Old-school gamers know a certain cheat code. Up, up, down, down... (No keyboard? Ask JaimeShell for some elmo rain.)",
  "Hint 3/4: Developers, open your browser console. Elmo left you a note.",
  "Hint 4/4: Elmo gets lonely. Leave the page alone for a minute and see who visits.",
];
let hintIndex = 0;

function listGames() {
  const links = [...document.querySelectorAll("#card7 a")].filter(
    (a) => a.textContent.trim().startsWith("Play it here") && !a.closest(".early-work")
  );
  const lines = links.map((a) => {
    const name = a.closest(".w3-quarter").querySelector("h5").textContent;
    return `&nbsp;&nbsp;<a href="${a.href}" target="_blank" class="term-link">${name}</a>`;
  });
  return "My games (click one to play):<br>" + lines.join("<br>");
}

function triggerJumpscare() {
  setTimeout(() => {
    const scare = document.getElementById("jumpscare");
    const sound = document.getElementById("scream");

    scare.style.display = "flex";
    sound.play();

    setTimeout(() => {
      scare.style.display = "none";
    }, 1500);
  }, 1000);
}

const emojis = ["🥚", "🦕", "🥚", "🐉", "🥚", "🐢"];
let current = 0;

function toggleAnimal() {
  const button = document.getElementById("egg-button");
  current = (current + 1) % emojis.length;
  button.innerHTML = emojis[current] + "<br>Click Me!";
}

function flipCard(tile) {
  tile.classList.toggle("flipped");
}

// Let keyboard users flip a tile with Enter or Space
document.querySelectorAll(".flip-container").forEach((tile) => {
  tile.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flipCard(tile);
    }
  });
});

// Little music player, drawn to match the buttons (the audio element has no controls of its own)
(function () {
  const music = document.getElementById("background-music");
  const play = document.getElementById("mp-play");
  const seek = document.getElementById("mp-seek");
  const time = document.getElementById("mp-time");
  if (!music || !play || !seek || !time) return;
  const fmt = (t) => (isFinite(t) ? Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0") : "0:00");
  let dragging = false;
  function show() {
    const d = music.duration;
    if (!dragging) seek.value = d ? Math.round((music.currentTime / d) * 1000) : 0;
    seek.style.setProperty("--mp-fill", seek.value / 10 + "%");
    time.textContent = fmt(music.currentTime) + " / " + fmt(d);
    const on = !music.paused;
    play.classList.toggle("playing", on);
    play.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  play.addEventListener("click", () => (music.paused ? music.play() : music.pause()));
  seek.addEventListener("input", () => {
    dragging = true;
    seek.style.setProperty("--mp-fill", seek.value / 10 + "%");
    if (music.duration) time.textContent = fmt((seek.value / 1000) * music.duration) + " / " + fmt(music.duration);
  });
  seek.addEventListener("change", () => {
    if (music.duration) music.currentTime = (seek.value / 1000) * music.duration;
    dragging = false;
    show();
  });
  ["play", "pause", "timeupdate", "loadedmetadata", "durationchange", "emptied"].forEach((e) => music.addEventListener(e, show));
  show();
})();

// Project chips: show every group, or just one kind
(function () {
  const chips = document.querySelectorAll(".project-chip");
  const groups = document.querySelectorAll(".project-group");
  chips.forEach((chip) =>
    chip.addEventListener("click", () => {
      const show = chip.dataset.show;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      groups.forEach((g) => (g.hidden = show !== "all" && g.dataset.group !== show));
    })
  );
})();
