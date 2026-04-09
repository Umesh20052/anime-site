const container = document.getElementById("wallpapers");

// 🚫 prevent duplicates
const usedImages = new Set();

// create card
function createCard(image, name, category) {

  if (usedImages.has(image)) return;
  usedImages.add(image);

  const card = document.createElement("div");
  card.className = "card";
  card.setAttribute("data-name", name.toLowerCase());
  card.setAttribute("data-category", category);

  card.innerHTML = `
    <img src="${image}" loading="lazy">
    <div class="heart">🤍</div>
    <button class="download" data-img="${image}">Download</button>
  `;

  container.appendChild(card);
}

// 🟢 YOUR WALLPAPERS
async function loadJSON() {
  const res = await fetch("wallpapers.json");
  const data = await res.json();

  data.forEach(w => createCard(w.image, w.name, "your"));
}

// 🔵 JIKAN (LIMITED)
async function loadJikan() {
  const res = await fetch("https://api.jikan.moe/v4/top/anime");
  const data = await res.json();

  data.data.slice(0, 2).forEach(anime => {
    createCard(anime.images.jpg.large_image_url, anime.title, "anime");
  });
}

// 🟣 WAIFU (LIMITED)
async function loadWaifu() {
  const res = await fetch("https://api.waifu.pics/sfw/waifu");
  const data = await res.json();

  createCard(data.url, "waifu", "waifu");
}

// 🚀 LOAD ALL
async function loadAll() {
  await loadJSON();   // fast (your images)
  await loadJikan();  // limited
  await loadWaifu();  // single request

  document.getElementById("loader").style.display = "none";
}

loadAll();