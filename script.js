// dark mode
document.getElementById("mode").onclick = () => {
  document.body.classList.toggle("light");
};

// heart
document.addEventListener("click", e => {
  if (e.target.classList.contains("heart")) {
    e.target.textContent =
      e.target.textContent === "🤍" ? "❤️" : "🤍";
  }
});

// download
document.addEventListener("click", e => {
  if (e.target.classList.contains("download")) {
    const link = document.createElement("a");
    link.href = e.target.dataset.img;
    link.download = "anime.jpg";
    link.click();
  }
});

// filter
let currentFilter = "all";

function setFilter(type) {
  currentFilter = type;
  applyFilters();
}

function applyFilters() {
  const val = document.getElementById("search").value.toLowerCase();

  document.querySelectorAll(".card").forEach(card => {
    const name = card.dataset.name;
    const cat = card.dataset.category;

    const show =
      (currentFilter === "all" || cat === currentFilter) &&
      name.includes(val);

    card.style.display = show ? "block" : "none";
  });
}

// search
document.getElementById("search").addEventListener("input", applyFilters);