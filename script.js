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
      response = "Available commands: help, whoami, joke, elmo overload";
      break;
    case "whoami":
      response =
        "Name: Jaime | Bug Catcher | Marathon Completer | Current Goal: Conquer Expo";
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
