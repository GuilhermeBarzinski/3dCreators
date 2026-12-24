const WHATSAPP_NUMBER = "5511999999999"; // Substitua pelo seu número com DDD

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const catFilters = document.querySelectorAll(".cat-filter");
const typeFilters = document.querySelectorAll(".type-filter");
const matFilters = document.querySelectorAll(".mat-filter");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const customOrderForm = document.getElementById("customOrderForm");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

function formatPrice(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const sortMode = sortSelect.value;

  const selectedCats = [...catFilters].filter(c => c.checked).map(c => c.value);
  const selectedTypes = [...typeFilters].filter(c => c.checked).map(c => c.value);
  const selectedMats = [...matFilters].filter(c => c.checked).map(c => c.value);

  let filtered = PRODUCTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(query) || p.categoryLabel.toLowerCase().includes(query);
    const matchCat = selectedCats.includes("all") || selectedCats.length === 0 || selectedCats.includes(p.category);
    const matchType = selectedTypes.length === 0 || selectedTypes.includes(p.type);
    const matchMat = selectedMats.length === 0 || selectedMats.includes(p.material);
    return matchSearch && matchCat && matchType && matchMat;
  });

  if (sortMode === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortMode === "price-desc") filtered.sort((a, b) => b.price - a.price);

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column: 1/-1; color: #6B7280;">Nenhum produto encontrado com esses filtros.</p>`;
    return;
  }

  productGrid.innerHTML = filtered.map(p => {
    const msg = encodeURIComponent(`Olá! Tenho interesse no produto "${p.name}" (${formatPrice(p.price)}) em ${p.material}.`);
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
    const badgeClass = p.type === "sob-demanda" ? "badge sob-demanda" : "badge";

    return `
      <article class="product-card">
        <div class="product-thumb">
          <span class="${badgeClass}">${p.typeLabel}</span>
          <span>${p.emoji}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${p.categoryLabel}</span>
          <h3>${p.name}</h3>
          <div class="product-meta">
            <span class="price">${formatPrice(p.price)}</span>
            <span class="material-tag">${p.material}</span>
          </div>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary">
            Ver Detalhes / Comprar
          </a>
        </div>
      </article>
    `;
  }).join("");
}

catFilters.forEach(input => {
  input.addEventListener("change", () => {
    if (input.value === "all" && input.checked) {
      catFilters.forEach(c => { if (c.value !== "all") c.checked = false; });
    } else if (input.value !== "all" && input.checked) {
      catFilters.forEach(c => { if (c.value === "all") c.checked = false; });
    }
    renderProducts();
  });
});

[...typeFilters, ...matFilters].forEach(el => el.addEventListener("change", renderProducts));
searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

customOrderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const title = document.getElementById("itemTitle").value.trim();
  const size = document.getElementById("itemSize").value.trim() || "Não especificado";
  const color = document.getElementById("itemColor").value.trim() || "Não especificada";
  const material = document.getElementById("itemMaterial").value;
  const description = document.getElementById("itemDescription").value.trim();
  const fileInput = document.getElementById("itemFile");
  const fileName = fileInput.files.length > 0 ? fileInput.files[0].name : "Nenhum arquivo anexado";

  const text = [
    `*Novo Pedido Personalizado - 3D Creators*`,
    `Nome: ${name}`,
    `Peça/Ideia: ${title}`,
    `Tamanho: ${size}`,
    `Cor: ${color}`,
    `Material: ${material}`,
    `Arquivo selecionado: ${fileName}`,
    `Descrição: ${description}`
  ].join("\n");

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
});

renderProducts();
