const result = document.querySelector(".result");
const searchInput = document.querySelector("#searchInput");
const categoryInput = document.querySelector("#categoryInput");
const sortInput = document.querySelector("#sortInput");
const searchBtn = document.querySelector("#searchBtn");

// Rasm ochilmay qolsa (havola o'lik bo'lsa) shu SVG ko'rsatiladi
const FALLBACK_IMG =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="300" height="320">
      <rect width="100%" height="100%" fill="#3a3a3a"/>
      <text x="50%" y="46%" font-family="Arial, sans-serif" font-size="40"
            text-anchor="middle" dy=".3em">🎬</text>
      <text x="50%" y="62%" font-family="Arial, sans-serif" font-size="15"
            fill="#bbbbbb" text-anchor="middle" dy=".3em">Rasm mavjud emas</text>
    </svg>
  `);

// HTML ichiga xavfsiz joylash uchun maxsus belgilarni escape qilish
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderMovies(list) {
  if (!list.length) {
    result.innerHTML = `<p class="empty">Hech qanday film topilmadi</p>`;
    return;
  }

  result.innerHTML = list
    .map((movie) => {
      const title = escapeHtml(movie.Title);
      const imageUrl = escapeHtml(movie.ImageURL);

      return `
      <div class="movie-card">
        <img
          class="movie-img"
          src="${imageUrl}"
          alt="${title}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${FALLBACK_IMG}';"
        >

        <div class="movie-info">
          <h3>${title}</h3>

          <p class="meta">
            ⭐ ${movie.imdb_rating} | 📅 ${movie.movie_year} | ⏱ ${movie.runtime} min
          </p>

          <p class="category">${escapeHtml(movie.Categories)}</p>

          <p class="summary">
            ${escapeHtml(movie.summary)}
          </p>
        </div>
      </div>
    `;
    })
    .join("");
}

function filterAndSortMovies() {
  const searchText = searchInput.value.trim().toLowerCase();
  const categoryText = categoryInput.value.trim().toLowerCase();
  const sortText = sortInput.value.trim().toLowerCase();

  let filtered = movies.filter((movie) => {
    const matchesTitle = movie.Title.toString()
      .toLowerCase()
      .includes(searchText);

    const matchesCategory =
      !categoryText ||
      categoryText === "all" ||
      movie.Categories.toLowerCase().includes(categoryText);

    return matchesTitle && matchesCategory;
  });

  if (sortText === "rating") {
    filtered.sort((a, b) => b.imdb_rating - a.imdb_rating);
  } else if (sortText === "year") {
    filtered.sort((a, b) => b.movie_year - a.movie_year);
  }

  renderMovies(filtered);
}

searchBtn.addEventListener("click", filterAndSortMovies);

searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") filterAndSortMovies();
});

// Boshlang'ich holatda barcha filmlarni ko'rsatish
renderMovies(movies);