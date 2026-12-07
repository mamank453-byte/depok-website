// Sistem pengelolaan gambar terpusat berbasis JavaScript
const imageData = {
  home: {
    hero: {
      name: "Panorama Kota Depok",
      category: "Kota",
      url: "/static/images/depok-hero.png",
      alt: "Pemandangan panorama Kota Depok, Jawa Barat",
      description: "Lanskap perkotaan dan ruang hijau Kota Depok sebagai beranda utama portal."
    }
  },
  sejarah: {
    cornelis: {
      name: "Cornelis Chastelein",
      category: "Sejarah",
      url: "/static/images/cornelis-chastelein.jpg",
      alt: "Potret Cornelis Chastelein, tokoh sejarah awal Depok",
      description: "Pembeli tanah Depok pada tahun 1696 dan penulis wasiat bersejarah tahun 1714."
    },
    gerejaLuar: {
      name: "GPIB Immanuel (Gereja Paulus) Depok Lama",
      category: "Sejarah",
      url: "/static/images/gereja-depok-lama.png",
      alt: "Tampak luar Gereja Paulus di kawasan Depok Lama",
      description: "Bangunan bersejarah peninggalan komunitas Depok Lama di Pancoran Mas."
    },
    gerejaDalam: {
      name: "Interior Gereja Depok Lama",
      category: "Sejarah",
      url: "/static/images/gereja-depok-lama-interior.png",
      alt: "Bagian dalam Gereja Paulus Depok Lama",
      description: "Interior bersejarah yang menjadi saksi perjalanan komunitas Depok sejak abad ke-18."
    }
  },
  profil: {
    balaiKota: {
      name: "Balai Kota Depok",
      category: "Kota",
      url: "/static/images/balai-kota-depok.jpg",
      alt: "Gedung Balai Kota Depok di Jalan Margonda Raya",
      description: "Pusat pemerintahan daerah Kota Depok di kawasan Jalan Margonda Raya."
    },
    petaJabar: {
      name: "Peta Lokasi Kota Depok di Jawa Barat",
      category: "Kota",
      url: "/static/images/peta-jabar-depok.png",
      alt: "Peta posisi geografis Kota Depok di Provinsi Jawa Barat",
      description: "Letak administratif Kota Depok di bagian utara Provinsi Jawa Barat."
    },
    lambang: {
      name: "Lambang Resmi Kota Depok",
      category: "Kota",
      url: "/static/images/lambang-depok.png",
      alt: "Lambang Kota Depok dengan semboyan Paricara Dharma",
      description: "Lambang daerah Kota Depok dengan semboyan Paricara Dharma (Abdi Kebenaran)."
    }
  },
  wisata: {
    situPengasinan: {
      name: "Situ Pengasinan",
      category: "Wisata",
      url: "/static/images/situ-pengasinan.jpg",
      alt: "Suasana perairan Situ Pengasinan di Sawangan, Depok",
      description: "Danau alami dan kawasan rekreasi warga di Kecamatan Sawangan."
    },
    tamanWiladatika: {
      name: "Taman Wiladatika",
      category: "Wisata",
      url: "/static/images/taman-wiladatika.jpg",
      alt: "Air mancur dan taman hijau Taman Bunga Wiladatika Depok",
      description: "Kawasan taman bunga dan ruang terbuka hijau keluarga di Harjamukti, Cimanggis."
    },
    dkandangFarm: {
      name: "D'Kandang Amazing Farm",
      category: "Wisata",
      url: "/static/images/dkandang-farm.svg",
      alt: "Ilustrasi agrowisata D'Kandang Amazing Farm di Sawangan, Depok",
      description: "Destinasi wisata edukasi peternakan dan pertanian ramah keluarga di Sawangan."
    },
    masjidKubahEmas: {
      name: "Masjid Dian Al-Mahri (Kubah Emas)",
      category: "Wisata",
      url: "/static/images/masjid-dian-al-mahri.jpg",
      alt: "Masjid Dian Al-Mahri atau Masjid Kubah Emas di Meruyung, Depok",
      description: "Ikon arsitektur religi Kota Depok dengan lima kubah berlapis emas."
    },
    situRawaBesar: {
      name: "Situ Rawa Besar",
      category: "Wisata",
      url: "/static/images/situ-rawa-besar.svg",
      alt: "Ilustrasi kawasan perairan Situ Rawa Besar di Pancoran Mas, Depok",
      description: "Lanskap perairan dan ruang resapan hijau di kawasan Depok Jaya, Pancoran Mas."
    },
    alunAlunDepok: {
      name: "Alun-Alun Kota Depok",
      category: "Wisata",
      url: "/static/images/alun-alun-depok.svg",
      alt: "Ilustrasi ruang terbuka publik Alun-Alun Kota Depok di Cilodong",
      description: "Ruang terbuka publik modern untuk olahraga, komunitas, dan rekreasi warga."
    }
  },
  kuliner: {
    belimbingDepok: {
      name: "Buah Belimbing Dewa Depok",
      category: "Kuliner",
      url: "/static/images/belimbing-depok.jpg",
      alt: "Buah belimbing segar sebagai ikon pertanian dan kuliner Depok",
      description: "Bahan utama berbagai produk olahan oleh-oleh khas UMKM Kota Depok."
    },
    dodolBelimbing: {
      name: "Dodol Belimbing",
      category: "Kuliner",
      url: "/static/images/dodol-depok.jpg",
      alt: "Proses pembuatan dodol tradisional khas daerah",
      description: "Olahan dodol manis berbahan sari buah belimbing produksi UMKM Depok."
    },
    sirupBelimbing: {
      name: "Sirup Belimbing",
      category: "Kuliner",
      url: "/static/images/sirup-belimbing.svg",
      alt: "Ilustrasi botol Sirup Belimbing Dewa khas UMKM Depok",
      description: "Minuman konsentrat segar berbahan belimbing yang dipasarkan pelaku UMKM."
    },
    keripikBelimbing: {
      name: "Keripik Belimbing",
      category: "Kuliner",
      url: "/static/images/keripik-buah.jpg",
      alt: "Olahan keripik buah renyah sebagai buah tangan",
      description: "Camilan kering renyah hasil pengeringan irisan buah belimbing."
    },
    cirengDepok: {
      name: "Cireng Depok",
      category: "Kuliner",
      url: "/static/images/cireng-depok.jpg",
      alt: "Cireng renyah jajanan populer UMKM Depok",
      description: "Jajanan berbahan tapioka yang populer sebagai produk kuliner UMKM Depok."
    }
  },
  pendidikan: {
    uiLibrary: {
      name: "Perpustakaan Pusat Universitas Indonesia",
      category: "Pendidikan",
      url: "/static/images/ui-perpustakaan.jpg",
      alt: "Gedung Perpustakaan Pusat Universitas Indonesia di Kampus Depok",
      description: "Salah satu pusat literasi dan akademik utama di Kampus UI Depok."
    },
    uiMasjid: {
      name: "Masjid Ukhuwah Islamiyah UI Depok",
      category: "Pendidikan",
      url: "/static/images/ui-masjid.jpg",
      alt: "Kawasan Masjid Universitas Indonesia di Depok",
      description: "Ruang ibadah dan aktivitas sosial sivitas akademika di Kampus UI Depok."
    },
    gunadarma: {
      name: "Universitas Gunadarma Depok",
      category: "Pendidikan",
      url: "/static/images/gunadarma-depok.jpg",
      alt: "Gedung kampus Universitas Gunadarma di Depok",
      description: "Perguruan tinggi swasta terkemuka yang tumbuh di koridor pendidikan Depok."
    },
    stasiunUi: {
      name: "Stasiun Universitas Indonesia",
      category: "Pendidikan",
      url: "/static/images/stasiun-ui-depok.jpg",
      alt: "Stasiun KRL Universitas Indonesia di Depok",
      description: "Simpul transportasi komuter bagi mahasiswa dan masyarakat Depok."
    }
  }
};

// Membuat gambar SVG fallback lokal apabila URL gagal dimuat
function createFallbackDataUri(label) {
  const safeLabel = String(label || "Kota Depok").replace(/[<>&"']/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
    <rect width="800" height="500" fill="#183d34"/>
    <circle cx="400" cy="210" r="64" fill="none" stroke="#c9a96a" stroke-width="2" opacity="0.7"/>
    <text x="400" y="222" text-anchor="middle" fill="#c9a96a" font-family="Georgia, serif" font-size="38" font-weight="bold">D.</text>
    <text x="400" y="310" text-anchor="middle" fill="#f5f4ef" font-family="Arial, sans-serif" font-size="20">${safeLabel}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function getImageEntry(keyPath) {
  if (!keyPath) return null;
  const parts = keyPath.split(".");
  let current = imageData;
  for (const part of parts) {
    if (current && Object.prototype.hasOwnProperty.call(current, part)) {
      current = current[part];
    } else {
      return null;
    }
  }
  return current && current.url ? current : null;
}

function hydrateImages(root = document) {
  root.querySelectorAll("img[data-image-key]").forEach((img) => {
    const entry = getImageEntry(img.dataset.imageKey);
    if (!entry) return;
    if (!img.getAttribute("src")) {
      img.src = entry.url;
    }
    if (!img.alt) {
      img.alt = entry.alt;
    }
    if (!img.hasAttribute("loading") && img.dataset.imageKey !== "home.hero") {
      img.loading = "lazy";
    }
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "true";
      img.src = createFallbackDataUri(entry.name || img.alt);
    });
  });
}

function getAllGalleryItems() {
  const items = [];
  Object.values(imageData).forEach((group) => {
    Object.values(group).forEach((entry) => {
      items.push(entry);
    });
  });
  return items;
}

document.addEventListener("DOMContentLoaded", () => {
  // 1. Loader awal
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => setTimeout(() => loader.classList.add("hidden"), 300));
  setTimeout(() => loader.classList.add("hidden"), 1500);

  // 2. Muat semua gambar melalui sistem imageData
  hydrateImages(document);

  // 3. Navigasi mobile
  const siteHeader = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const closeMobileMenu = () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  };
  menuToggle.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
  });

  // 4. Sistem Navigasi SPA (History API pushState & popstate)
  const ROUTE_PATHS = {
    home: "/",
    sejarah: "/sejarah",
    profil: "/profil",
    wisata: "/wisata",
    kuliner: "/kuliner",
    pendidikan: "/pendidikan",
    galeri: "/galeri",
    peta: "/peta",
    sitemap: "/sitemap"
  };

  const pages = Array.from(document.querySelectorAll(".spa-page"));
  const navItems = Array.from(navLinks.querySelectorAll("a[data-route]"));
  const footerNavItems = Array.from(document.querySelectorAll(".footer-nav a[data-route]"));
  let currentPageKey = "home";
  let lastVisitedPageKey = null;

  function resolveRouteFromPath(pathname) {
    const clean = pathname.replace(/\/+$/, "").toLowerCase() || "/";
    if (clean === "/lokasi") return "peta";
    const found = Object.entries(ROUTE_PATHS).find(([, path]) => path === clean);
    return found ? found[0] : "home";
  }

  function showPage(pageKey, { pushHistory = true, scrollTop = true } = {}) {
    const targetKey = ROUTE_PATHS[pageKey] ? pageKey : "home";
    const targetPage = document.getElementById(`page-${targetKey}`);
    if (!targetPage) return;

    if (currentPageKey && currentPageKey !== targetKey) {
      lastVisitedPageKey = currentPageKey;
    }
    currentPageKey = targetKey;

    pages.forEach((section) => {
      const isTarget = section === targetPage;
      section.classList.toggle("active", isTarget);
      section.hidden = !isTarget;
    });

    // Indikator menu aktif pada navbar dan footer
    navItems.forEach((link) => {
      link.classList.toggle("active", link.dataset.route === targetKey);
    });
    footerNavItems.forEach((link) => {
      link.classList.toggle("active", link.dataset.route === targetKey);
    });

    // Header solid pada halaman selain Beranda agar kontras tetap terjaga
    siteHeader.classList.toggle("site-header--solid", targetKey !== "home");

    // Perbarui judul tab browser
    if (targetPage.dataset.title) {
      document.title = targetPage.dataset.title;
    }

    // Perbarui URL dengan History API tanpa reload
    const nextPath = ROUTE_PATHS[targetKey];
    if (pushHistory && window.location.pathname !== nextPath) {
      history.pushState({ page: targetKey }, "", nextPath);
    }

    closeMobileMenu();
    if (targetKey === "sitemap" && typeof renderSitemap === "function") {
      renderSitemap();
    }
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Delegasi klik seluruh tautan internal SPA
  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-route]");
    if (!link) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    showPage(link.dataset.route, { pushHistory: true, scrollTop: true });
  });

  // Dukungan tombol Back & Forward browser
  window.addEventListener("popstate", (event) => {
    const statePage = event.state && event.state.page;
    const pageKey = statePage || resolveRouteFromPath(window.location.pathname);
    showPage(pageKey, { pushHistory: false, scrollTop: true });
  });

  // Inisialisasi halaman awal berdasarkan URL/server
  const initialPage = document.body.dataset.initialPage || resolveRouteFromPath(window.location.pathname);
  history.replaceState({ page: initialPage }, "", ROUTE_PATHS[initialPage] || "/");
  showPage(initialPage, { pushHistory: false, scrollTop: false });

  // 5. Tombol kembali ke atas
  const backTop = document.getElementById("backTop");
  window.addEventListener("scroll", () => {
    backTop.classList.toggle("visible", window.scrollY > 400);
  });
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // 6. Wisata: Pencarian, Filter Kategori, dan Modal Detail
  let destinationsData = [];
  let foodsData = [];
  fetch("/api/portal-data")
    .then((r) => r.json())
    .then((data) => {
      destinationsData = data.destinations || [];
      foodsData = data.foods || [];
      renderSitemap();
    })
    .catch(() => {
      destinationsData = [];
      foodsData = [];
    });

  const wisataSearch = document.getElementById("wisataSearch");
  const wisataFilters = document.getElementById("wisataFilters");
  const wisataCards = Array.from(document.querySelectorAll("#wisataGrid .place-card"));
  const wisataEmpty = document.getElementById("wisataEmpty");
  let activeWisataCategory = "all";

  function filterWisata() {
    const term = (wisataSearch ? wisataSearch.value : "").trim().toLowerCase();
    let visibleCount = 0;
    wisataCards.forEach((card) => {
      const matchCat = activeWisataCategory === "all" || card.dataset.category === activeWisataCategory;
      const text = `${card.dataset.name} ${card.dataset.location} ${card.dataset.category}`.toLowerCase();
      const matchSearch = !term || text.includes(term);
      const visible = matchCat && matchSearch;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (wisataEmpty) {
      wisataEmpty.hidden = visibleCount > 0;
    }
  }

  if (wisataSearch) {
    wisataSearch.addEventListener("input", filterWisata);
  }
  if (wisataFilters) {
    wisataFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      wisataFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeWisataCategory = btn.dataset.category || "all";
      filterWisata();
    });
  }

  // Modal Detail Wisata
  const placeModal = document.getElementById("placeModal");
  const modalImage = document.getElementById("modalImage");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetail = document.getElementById("modalDetail");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalLocation = document.getElementById("modalLocation");
  const modalExternalMap = document.getElementById("modalExternalMap");
  const modalOpenInternalMap = document.getElementById("modalOpenInternalMap");
  let currentModalQuery = "Depok, Jawa Barat, Indonesia";

  function closePlaceModal() {
    placeModal.classList.remove("open");
    placeModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".card-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.placeId;
      const card = btn.closest(".place-card");
      const found = destinationsData.find((d) => d.id === id);

      const title = found ? found.name : card.querySelector("h3").textContent;
      const category = found ? found.category : card.querySelector(".category").textContent;
      const detail = found ? found.detail : card.querySelector("p").textContent;
      const location = found ? found.location : card.querySelector(".card-location").textContent.replace("⌖ ", "");
      const query = found ? found.query : title;
      const cardImg = card.querySelector("img");

      modalImage.src = cardImg ? cardImg.src : "";
      modalImage.alt = title;
      modalCategory.textContent = category;
      modalTitle.textContent = title;
      modalDetail.textContent = detail;
      modalLocation.textContent = `⌖ ${location}`;
      currentModalQuery = query;
      modalExternalMap.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

      modalHighlights.innerHTML = "";
      if (found && Array.isArray(found.highlights)) {
        found.highlights.forEach((hl) => {
          const chip = document.createElement("span");
          chip.textContent = hl;
          modalHighlights.appendChild(chip);
        });
      }

      placeModal.classList.add("open");
      placeModal.setAttribute("aria-hidden", "false");
    });
  });

  document.getElementById("modalClose").addEventListener("click", closePlaceModal);
  placeModal.addEventListener("click", (event) => {
    if (event.target === placeModal) closePlaceModal();
  });
  modalOpenInternalMap.addEventListener("click", () => {
    closePlaceModal();
    showPage("peta", { pushHistory: true, scrollTop: true });
    updateMapLocation(currentModalQuery);
  });

  // 7. Galeri Dinamis + Lightbox dengan Prev/Next
  const galleryGrid = document.getElementById("galleryGrid");
  const galleryFilters = document.getElementById("galleryFilters");
  const allGalleryItems = getAllGalleryItems();
  let visibleGalleryItems = [...allGalleryItems];
  let currentLightboxIndex = 0;

  function renderGallery(category = "all") {
    if (!galleryGrid) return;
    visibleGalleryItems =
      category === "all"
        ? [...allGalleryItems]
        : allGalleryItems.filter((item) => item.category === category);

    galleryGrid.innerHTML = "";
    visibleGalleryItems.forEach((item, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-card";
      if (index === 0 && category === "all") {
        btn.classList.add("gallery-card--featured");
      }

      const img = document.createElement("img");
      img.src = item.url;
      img.alt = item.alt;
      img.loading = "lazy";
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "true";
        img.src = createFallbackDataUri(item.name);
      });

      const overlay = document.createElement("div");
      overlay.className = "gallery-card-overlay";
      overlay.innerHTML = `<span class="gallery-cat">${item.category}</span><strong>${item.name}</strong>`;

      btn.appendChild(img);
      btn.appendChild(overlay);
      btn.addEventListener("click", () => openLightbox(index));
      galleryGrid.appendChild(btn);
    });
  }

  if (galleryFilters) {
    galleryFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      galleryFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.galleryCat || "all");
    });
  }
  renderGallery("all");

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");

  function showLightboxAt(index) {
    if (!visibleGalleryItems.length) return;
    currentLightboxIndex = (index + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[currentLightboxIndex];
    lightboxImage.src = item.url;
    lightboxImage.alt = item.alt;
    lightboxTitle.textContent = item.name;
    lightboxCaption.textContent = item.description;
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${visibleGalleryItems.length} · ${item.category}`;
  }

  function openLightbox(index) {
    showLightboxAt(index);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => showLightboxAt(currentLightboxIndex - 1));
  document.getElementById("lightboxNext").addEventListener("click", () => showLightboxAt(currentLightboxIndex + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      closePlaceModal();
    }
    if (lightbox.classList.contains("open")) {
      if (event.key === "ArrowLeft") showLightboxAt(currentLightboxIndex - 1);
      if (event.key === "ArrowRight") showLightboxAt(currentLightboxIndex + 1);
    }
  });

  // 8. Jelajahi Peta: Pencarian Google Maps + Quick Chips
  const mapForm = document.getElementById("mapForm");
  const mapSearch = document.getElementById("mapSearch");
  const mapFrame = document.getElementById("mapFrame");
  const openMaps = document.getElementById("openMaps");
  const mapQuickChips = document.getElementById("mapQuickChips");

  async function updateMapLocation(query) {
    const cleanQuery = (query || "").trim();
    if (!cleanQuery) return;
    if (mapSearch) mapSearch.value = cleanQuery;

    const button = mapForm ? mapForm.querySelector("button") : null;
    const original = button ? button.innerHTML : "";
    if (button) {
      button.disabled = true;
      button.textContent = "Mencari...";
    }
    try {
      const response = await fetch(`/api/map?q=${encodeURIComponent(cleanQuery)}`);
      const data = await response.json();
      mapFrame.src = data.embed_url;
      openMaps.href = data.external_url;
    } catch (_) {
      openMaps.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cleanQuery)}`;
    } finally {
      if (button) {
        button.disabled = false;
        button.innerHTML = original;
      }
    }
  }

  if (mapForm) {
    mapForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const q = mapSearch.value.trim();
      if (!q) {
        mapSearch.focus();
        return;
      }
      updateMapLocation(q);
    });
  }

  if (mapQuickChips) {
    mapQuickChips.addEventListener("click", (event) => {
      const chip = event.target.closest("button[data-query]");
      if (!chip) return;
      updateMapLocation(chip.dataset.query);
    });
  }

  // 9. Sitemap Interaktif: Pusat Navigasi, Pencarian, & Expand/Collapse
  const sitemapTree = document.getElementById("sitemapTree");
  const sitemapSummary = document.getElementById("sitemapSummary");
  const sitemapSearch = document.getElementById("sitemapSearch");
  const sitemapEmpty = document.getElementById("sitemapEmpty");
  const sitemapExpandAll = document.getElementById("sitemapExpandAll");
  const sitemapCollapseAll = document.getElementById("sitemapCollapseAll");

  const expandedNodes = new Set(["wisata", "kuliner", "galeri", "peta"]);

  function buildSitemapNodes() {
    const destChildren = (destinationsData.length
      ? destinationsData
      : Array.from(document.querySelectorAll("#wisataGrid .place-card")).map((card) => ({
          id: card.querySelector(".card-detail-btn")?.dataset.placeId || "",
          name: card.querySelector("h3")?.textContent || "",
          category: card.dataset.category || "Wisata"
        }))
    ).map((d) => ({
      title: d.name,
      meta: d.category,
      route: "wisata",
      action: () => {
        showPage("wisata", { pushHistory: true, scrollTop: true });
        if (d.id) {
          const btn = document.querySelector(`.card-detail-btn[data-place-id="${d.id}"]`);
          if (btn) setTimeout(() => btn.click(), 180);
        }
      }
    }));

    const foodChildren = (foodsData.length
      ? foodsData
      : Array.from(document.querySelectorAll("#page-kuliner .food-catalog-card")).map((card) => ({
          name: card.querySelector("h3")?.textContent || "",
          category: card.querySelector(".small-label")?.textContent || "Kuliner"
        }))
    ).map((f) => ({
      title: f.name,
      meta: f.category,
      route: "kuliner",
      action: () => showPage("kuliner", { pushHistory: true, scrollTop: true })
    }));

    const galleryCats = ["Semua", "Kota", "Sejarah", "Wisata", "Pendidikan", "Kuliner"].map((cat) => ({
      title: `Galeri ${cat}`,
      meta: "Filter Foto",
      route: "galeri",
      action: () => {
        showPage("galeri", { pushHistory: true, scrollTop: true });
        const catVal = cat === "Semua" ? "all" : cat;
        const btn = document.querySelector(`#galleryFilters .filter-btn[data-gallery-cat="${catVal}"]`);
        if (btn) btn.click();
      }
    }));

    const mapChildren = Array.from(document.querySelectorAll("#mapQuickChips button[data-query]")).map((btn) => ({
      title: btn.textContent.trim(),
      meta: "Lokasi Peta",
      route: "peta",
      action: () => {
        showPage("peta", { pushHistory: true, scrollTop: true });
        updateMapLocation(btn.dataset.query);
      }
    }));

    return [
      {
        key: "home",
        icon: "⌂",
        title: "Beranda",
        routePath: "/",
        description: "Halaman utama portal berisi sambutan, ringkasan statistik Kota Depok, serta preview sejarah, wisata, dan kuliner.",
        children: [
          { title: "Hero & Sambutan Kota", meta: "Bagian Utama", route: "home" },
          { title: "Statistik Wilayah Depok", meta: "199,91 km² · 11 Kec.", route: "home" },
          { title: "Preview Kategori Portal", meta: "Akses Cepat", route: "home" }
        ]
      },
      {
        key: "sejarah",
        icon: "◷",
        title: "Sejarah Depok",
        routePath: "/sejarah",
        description: "Kisah Cornelis Chastelein, asal-usul nama Depok, masa kolonial, Kotatif 1982, hingga Kota Otonom 1999.",
        children: [
          { title: "Cornelis Chastelein (1696–1714)", meta: "Tokoh Sejarah", route: "sejarah" },
          { title: "Asal-usul Nama & 4 Era Sejarah", meta: "Artikel", route: "sejarah" },
          { title: "Linimasa Sejarah Depok", meta: "Kronologi", route: "sejarah" },
          { title: "Galeri Foto Sejarah", meta: "Arsip Visual", route: "sejarah" }
        ]
      },
      {
        key: "profil",
        icon: "◈",
        title: "Profil Kota",
        routePath: "/profil",
        description: "Letak geografis, luas wilayah, sistem pemerintahan, lambang Paricara Dharma, serta infografis 11 kecamatan & 63 kelurahan.",
        children: [
          { title: "Letak & Kondisi Geografis", meta: "Geografi", route: "profil" },
          { title: "Lambang & Julukan Kota", meta: "Identitas", route: "profil" },
          { title: "Infografis 11 Kecamatan (63 Kelurahan)", meta: "Data Wilayah", route: "profil" }
        ]
      },
      {
        key: "wisata",
        icon: "✦",
        title: "Wisata",
        routePath: "/wisata",
        description: "Direktori destinasi wisata Kota Depok lengkap dengan pencarian, filter kategori, dan modal detail setiap lokasi.",
        children: destChildren
      },
      {
        key: "kuliner",
        icon: "❖",
        title: "Kuliner",
        routePath: "/kuliner",
        description: "Katalog kuliner khas dan produk oleh-oleh UMKM Depok dengan ikon buah Belimbing Dewa.",
        children: foodChildren
      },
      {
        key: "pendidikan",
        icon: "◉",
        title: "Pendidikan & Masyarakat",
        routePath: "/pendidikan",
        description: "Informasi perguruan tinggi di Depok (UI, Gunadarma, PNJ), keberagaman sosial, ekonomi UMKM, dan ruang publik.",
        children: [
          { title: "Universitas Indonesia & Kampus Depok", meta: "Perguruan Tinggi", route: "pendidikan" },
          { title: "Kehidupan Sosial, Ekonomi & Ruang Publik", meta: "3 Pilar", route: "pendidikan" }
        ]
      },
      {
        key: "galeri",
        icon: "◫",
        title: "Galeri",
        routePath: "/galeri",
        description: "Koleksi foto Kota Depok dalam grid modern dengan filter kategori dan lightbox navigasi Sebelumnya/Berikutnya.",
        children: galleryCats
      },
      {
        key: "peta",
        icon: "⌖",
        title: "Jelajahi Peta",
        routePath: "/peta",
        description: "Peta interaktif Google Maps Embed untuk mencari alamat, destinasi wisata, serta melihat koordinat Kota Depok.",
        children: mapChildren
      },
      {
        key: "sitemap",
        icon: "☷",
        title: "Sitemap",
        routePath: "/sitemap",
        description: "Pusat navigasi terstruktur untuk melihat dan mengakses seluruh halaman serta subkategori portal Mengenal Kota Depok.",
        children: []
      }
    ];
  }

  function renderSitemap() {
    if (!sitemapTree) return;
    const term = (sitemapSearch ? sitemapSearch.value : "").trim().toLowerCase();
    const nodes = buildSitemapNodes();
    sitemapTree.innerHTML = "";

    let visibleParents = 0;
    let totalSubItems = 0;
    nodes.forEach((n) => {
      totalSubItems += n.children.length;
    });

    if (sitemapSummary) {
      sitemapSummary.innerHTML = `
        <div class="sitemap-stat"><strong>${nodes.length}</strong><span>Halaman Utama</span></div>
        <div class="sitemap-stat"><strong>${totalSubItems}</strong><span>Subbagian &amp; Item Konten</span></div>
        <div class="sitemap-stat"><strong>${ROUTE_PATHS[currentPageKey] || "/sitemap"}</strong><span>Halaman Aktif Saat Ini</span></div>
      `;
    }

    nodes.forEach((node) => {
      const parentMatches =
        !term ||
        node.title.toLowerCase().includes(term) ||
        node.description.toLowerCase().includes(term) ||
        node.routePath.toLowerCase().includes(term);

      const matchingChildren = term
        ? node.children.filter((c) => `${c.title} ${c.meta}`.toLowerCase().includes(term))
        : node.children;

      if (term && !parentMatches && matchingChildren.length === 0) {
        return;
      }

      visibleParents += 1;
      const hasChildren = matchingChildren.length > 0;
      const isExpanded = term ? matchingChildren.length > 0 : expandedNodes.has(node.key);
      const isCurrent = currentPageKey === node.key;
      const isPrevious = lastVisitedPageKey === node.key && !isCurrent;

      const card = document.createElement("article");
      card.className = "sitemap-card";
      if (isCurrent) card.classList.add("is-current");

      const header = document.createElement("div");
      header.className = "sitemap-card-head";

      const titleGroup = document.createElement("div");
      titleGroup.className = "sitemap-title-group";

      const iconEl = document.createElement("span");
      iconEl.className = "sitemap-icon";
      iconEl.setAttribute("aria-hidden", "true");
      iconEl.textContent = node.icon;

      const info = document.createElement("div");
      const badges = [];
      if (isCurrent) badges.push('<span class="sitemap-badge is-active">Sedang dibuka</span>');
      if (isPrevious) badges.push('<span class="sitemap-badge is-prev">Terakhir dikunjungi</span>');

      info.innerHTML = `
        <div class="sitemap-title-row">
          <h3><a href="${node.routePath}" data-route="${node.key}">${node.title}</a></h3>
          <code class="sitemap-route">${node.routePath}</code>
          ${badges.join("")}
        </div>
        <p>${node.description}</p>
      `;

      titleGroup.appendChild(iconEl);
      titleGroup.appendChild(info);

      const actions = document.createElement("div");
      actions.className = "sitemap-card-actions";

      const openLink = document.createElement("a");
      openLink.href = node.routePath;
      openLink.dataset.route = node.key;
      openLink.className = "sitemap-visit-btn";
      openLink.innerHTML = 'Buka <span>→</span>';
      actions.appendChild(openLink);

      if (hasChildren) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "sitemap-toggle-btn";
        toggleBtn.setAttribute("aria-expanded", String(isExpanded));
        toggleBtn.innerHTML = isExpanded ? "Tutup −" : `Sub (${matchingChildren.length}) +`;
        toggleBtn.addEventListener("click", () => {
          if (expandedNodes.has(node.key)) {
            expandedNodes.delete(node.key);
          } else {
            expandedNodes.add(node.key);
          }
          renderSitemap();
        });
        actions.appendChild(toggleBtn);
      }

      header.appendChild(titleGroup);
      header.appendChild(actions);
      card.appendChild(header);

      if (hasChildren) {
        const childList = document.createElement("ul");
        childList.className = "sitemap-children";
        if (!isExpanded) childList.hidden = true;

        matchingChildren.forEach((child) => {
          const li = document.createElement("li");
          const link = document.createElement("a");
          link.href = ROUTE_PATHS[child.route] || "/";
          link.className = "sitemap-child-link";
          link.innerHTML = `<span class="child-bullet">└</span><span class="child-title">${child.title}</span><span class="child-meta">${child.meta}</span>`;
          link.addEventListener("click", (event) => {
            event.preventDefault();
            if (typeof child.action === "function") {
              child.action();
            } else {
              showPage(child.route, { pushHistory: true, scrollTop: true });
            }
          });
          li.appendChild(link);
          childList.appendChild(li);
        });

        card.appendChild(childList);
      }

      sitemapTree.appendChild(card);
    });

    if (sitemapEmpty) {
      sitemapEmpty.hidden = visibleParents > 0;
    }
  }

  if (sitemapSearch) {
    sitemapSearch.addEventListener("input", renderSitemap);
  }
  if (sitemapExpandAll) {
    sitemapExpandAll.addEventListener("click", () => {
      buildSitemapNodes().forEach((n) => {
        if (n.children.length) expandedNodes.add(n.key);
      });
      renderSitemap();
    });
  }
  if (sitemapCollapseAll) {
    sitemapCollapseAll.addEventListener("click", () => {
      expandedNodes.clear();
      renderSitemap();
    });
  }
  renderSitemap();
});
