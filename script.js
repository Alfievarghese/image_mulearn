const galleryItems = [
  {
    id: "neon-rain",
    title: "Neon Rain Market",
    category: "Neon",
    mood: "electric market rain magenta cyan",
    description: "A street market caught between wet pavement, fluorescent signs, and late-night color.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=82",
    alt: "Neon city street reflected on wet pavement at night",
  },
  {
    id: "still-window",
    title: "Window With No Hurry",
    category: "Still",
    mood: "quiet interior window warm sunlight",
    description: "Soft indoor light and a slow afternoon frame for a still-life pause.",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=82",
    alt: "Minimal window interior with soft light",
  },
  {
    id: "wild-ridge",
    title: "Ridge Before Weather",
    category: "Wild",
    mood: "mountain wild fog green ridge",
    description: "A mountain edge holding its breath before the cloud cover rolls in.",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=82",
    alt: "Misty green mountain ridge",
  },
  {
    id: "urban-geometry",
    title: "Concrete With a Pulse",
    category: "Urban",
    mood: "architecture concrete city geometry",
    description: "Urban geometry made softer by shadow, repetition, and one brave slice of sky.",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?auto=format&fit=crop&w=1200&q=82",
    alt: "City architecture and geometric buildings",
  },
  {
    id: "neon-diner",
    title: "After-Hours Diner",
    category: "Neon",
    mood: "diner red lights night retro",
    description: "A roadside glow that feels like a film still from a story that starts after midnight.",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=82",
    alt: "Colorful night scene with glowing lights",
  },
  {
    id: "still-table",
    title: "Table Study in Amber",
    category: "Still",
    mood: "table amber quiet texture",
    description: "A quiet tabletop composition where texture does most of the talking.",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=82",
    alt: "Warm still life texture with sunlight",
  },
  {
    id: "wild-water",
    title: "Cold Water Letter",
    category: "Wild",
    mood: "water river wild blue motion",
    description: "Fast water, clean air, and the kind of blue that makes everything else seem louder.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=82",
    alt: "Wide wild landscape with water and green hills",
  },
  {
    id: "urban-crossing",
    title: "Crosswalk Static",
    category: "Urban",
    mood: "street crossing city movement",
    description: "A city crossing frozen just long enough to notice the rhythm underneath.",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=82",
    alt: "Urban street scene with architectural lines",
  },
  {
    id: "neon-blue",
    title: "Blue Hour Signal",
    category: "Neon",
    mood: "blue hour signal glow city",
    description: "A cool electric frame with enough shadow to keep the scene mysterious.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=82",
    alt: "Blue-toned landscape during evening light",
  },
];

const state = {
  activeFilter: "All",
  query: "",
  selectedId: galleryItems[0].id,
  visibleItems: [...galleryItems],
  favorites: new Set(JSON.parse(localStorage.getItem("chromaticFavorites") || "[]")),
};

const elements = {
  grid: document.querySelector("#gallery-grid"),
  empty: document.querySelector("#empty-state"),
  search: document.querySelector("#search-input"),
  filterButtons: document.querySelectorAll(".filter-button"),
  visibleCount: document.querySelector("#visible-count"),
  featuredImage: document.querySelector("#featured-image"),
  featuredTitle: document.querySelector("#featured-title"),
  featuredCategory: document.querySelector("#featured-category"),
  featuredDescription: document.querySelector("#featured-description"),
  openFeatured: document.querySelector("#open-featured"),
  favoriteFeatured: document.querySelector("#favorite-featured"),
  shuffleButton: document.querySelector("#shuffle-button"),
  lightbox: document.querySelector("#lightbox"),
  lightboxImage: document.querySelector("#lightbox-image"),
  lightboxTitle: document.querySelector("#lightbox-title"),
  lightboxCategory: document.querySelector("#lightbox-category"),
  lightboxDescription: document.querySelector("#lightbox-description"),
  closeLightbox: document.querySelector("#close-lightbox"),
  previousImage: document.querySelector("#previous-image"),
  nextImage: document.querySelector("#next-image"),
};

function getSelectedItem() {
  return galleryItems.find((item) => item.id === state.selectedId) || state.visibleItems[0] || galleryItems[0];
}

function saveFavorites() {
  localStorage.setItem("chromaticFavorites", JSON.stringify([...state.favorites]));
}

function filterGallery() {
  const query = state.query.trim().toLowerCase();

  state.visibleItems = galleryItems.filter((item) => {
    const matchesCategory = state.activeFilter === "All" || item.category === state.activeFilter;
    const searchableText = `${item.title} ${item.category} ${item.mood} ${item.description}`.toLowerCase();
    const matchesSearch = query === "" || searchableText.includes(query);

    return matchesCategory && matchesSearch;
  });

  if (!state.visibleItems.some((item) => item.id === state.selectedId) && state.visibleItems.length > 0) {
    state.selectedId = state.visibleItems[0].id;
  }

  renderGallery();
  renderFeatured();
}

function renderFeatured() {
  const item = getSelectedItem();
  const isFavorite = state.favorites.has(item.id);

  elements.featuredImage.src = item.image;
  elements.featuredImage.alt = item.alt;
  elements.featuredTitle.textContent = item.title;
  elements.featuredCategory.textContent = item.category;
  elements.featuredDescription.textContent = item.description;
  elements.favoriteFeatured.textContent = isFavorite ? "Favorited" : "Favorite";
  elements.favoriteFeatured.classList.toggle("is-favorite", isFavorite);
}

function renderGallery() {
  elements.grid.innerHTML = "";
  elements.visibleCount.textContent = state.visibleItems.length;
  elements.empty.hidden = state.visibleItems.length !== 0;

  state.visibleItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = `gallery-card${item.id === state.selectedId ? " selected" : ""}`;
    card.dataset.id = item.id;

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.alt;
    image.loading = "lazy";

    const overlay = document.createElement("div");
    overlay.className = "card-overlay";

    const copy = document.createElement("div");
    copy.className = "card-copy";
    copy.innerHTML = `<span>${item.category}</span><h3>${item.title}</h3>`;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.textContent = "Open";
    openButton.addEventListener("click", (event) => {
      event.stopPropagation();
      selectImage(item.id);
      openLightbox();
    });

    const favoriteButton = document.createElement("button");
    favoriteButton.type = "button";
    favoriteButton.textContent = state.favorites.has(item.id) ? "Favorited" : "Favorite";
    favoriteButton.classList.toggle("is-favorite", state.favorites.has(item.id));
    favoriteButton.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleFavorite(item.id);
    });

    actions.append(openButton, favoriteButton);
    overlay.append(copy, actions);
    card.append(image, overlay);
    card.addEventListener("click", () => selectImage(item.id));
    elements.grid.appendChild(card);
  });
}

function selectImage(id) {
  state.selectedId = id;
  renderGallery();
  renderFeatured();
}

function toggleFavorite(id = state.selectedId) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
  }

  saveFavorites();
  renderGallery();
  renderFeatured();
}

function openLightbox() {
  const item = getSelectedItem();

  elements.lightboxImage.src = item.image;
  elements.lightboxImage.alt = item.alt;
  elements.lightboxTitle.textContent = item.title;
  elements.lightboxCategory.textContent = item.category;
  elements.lightboxDescription.textContent = item.description;
  elements.lightbox.classList.add("open");
  elements.lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  elements.closeLightbox.focus();
}

function closeLightbox() {
  elements.lightbox.classList.remove("open");
  elements.lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
}

function stepImage(direction) {
  const source = state.visibleItems.length > 0 ? state.visibleItems : galleryItems;
  const currentIndex = source.findIndex((item) => item.id === state.selectedId);
  const nextIndex = (currentIndex + direction + source.length) % source.length;

  selectImage(source[nextIndex].id);

  if (elements.lightbox.classList.contains("open")) {
    openLightbox();
  }
}

function shuffleGallery() {
  const shuffled = [...galleryItems].sort(() => Math.random() - 0.5);
  galleryItems.splice(0, galleryItems.length, ...shuffled);
  state.selectedId = galleryItems[0].id;
  filterGallery();
}

elements.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  filterGallery();
});

elements.filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.activeFilter = button.dataset.filter;
    elements.filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    filterGallery();
  });
});

elements.openFeatured.addEventListener("click", openLightbox);
elements.favoriteFeatured.addEventListener("click", () => toggleFavorite());
elements.shuffleButton.addEventListener("click", shuffleGallery);
elements.closeLightbox.addEventListener("click", closeLightbox);
elements.previousImage.addEventListener("click", () => stepImage(-1));
elements.nextImage.addEventListener("click", () => stepImage(1));

elements.lightbox.addEventListener("click", (event) => {
  if (event.target === elements.lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    stepImage(-1);
  }

  if (event.key === "ArrowRight") {
    stepImage(1);
  }
});

filterGallery();
