const board = document.getElementById("board");
const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageInfo = document.getElementById("pageInfo");

let page = 1;
const limit = 6;

async function loadInternships() {
  const params = new URLSearchParams({
    page,
    limit,
    q: searchInput.value.trim(),
    location: locationFilter.value,
  });

  const res = await fetch(`/api/internships?${params.toString()}`);
  const data = await res.json();

  renderCards(data.items || []);
  pageInfo.textContent = `Page ${data.page} of ${Math.max(1, data.totalPages)}`;
  prevBtn.disabled = data.page <= 1;
  nextBtn.disabled = data.page >= data.totalPages;
}

function renderCards(items) {
  if (!items.length) {
    board.innerHTML = `<p>No internships match your filter.</p>`;
    return;
  }

  board.innerHTML = items
    .map(
      (item) => `
      <article class="card">
        <span class="badge">${escapeHtml(item.location)}</span>
        <h2>${escapeHtml(item.title)}</h2>
        <p>${escapeHtml(item.company)}</p>
        <p>${escapeHtml(item.stipend || "Unpaid / Stipend TBA")}</p>
      </article>
    `
    )
    .join("");
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

searchInput.addEventListener("input", () => { page = 1; loadInternships(); });
locationFilter.addEventListener("change", () => { page = 1; loadInternships(); });
prevBtn.addEventListener("click", () => { page -= 1; loadInternships(); });
nextBtn.addEventListener("click", () => { page += 1; loadInternships(); });

loadInternships();