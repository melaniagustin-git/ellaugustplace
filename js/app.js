// 1. Ambil elemen-elemen utama dari index.html
const albumListView = document.getElementById("album-list-view");
const albumDetailView = document.getElementById("album-detail-view");
const albumGrid = document.getElementById("album-grid");
const polaroidGrid = document.getElementById("polaroid-grid");
const detailTitle = document.getElementById("detail-title");
const detailDesc = document.getElementById("detail-desc");
const backBtn = document.getElementById("back-to-albums");

// Sudut kemiringan acak ringan agar terasa seperti Polaroid asli
const POLAROID_TILTS = ["-1.8deg", "1.4deg", "-1deg", "1.6deg", "-1.4deg", "1deg"];

/**
 * 2. Render Daftar Sampul Album
 */
function renderAlbums() {
  albumGrid.innerHTML = "";

  ALBUMS.forEach((album) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "album-card";
    card.dataset.theme = album.theme || "pink";

    card.innerHTML = `
      <div class="album-cover-wrap">
        <img src="${album.cover}" alt="Sampul ${album.title}" class="album-cover" loading="lazy" />
      </div>
      <div class="album-info">
        <div class="album-meta">
          <h3 class="album-title">${album.title}</h3>
          <span class="album-count">${album.photos.length} Foto</span>
        </div>
        <p class="album-desc">${album.description}</p>
        <span class="album-cta">Buka Album &rarr;</span>
      </div>
    `;

    card.addEventListener("click", (event) => {
      spawnClickParticles(event.clientX, event.clientY, 8);
      openAlbum(album.id);
    });

    albumGrid.appendChild(card);
  });
}

/**
 * 3. Masuk ke Dalam Album & Tampilkan Foto Polaroid
 */
function openAlbum(albumId) {
  const selectedAlbum = ALBUMS.find((item) => item.id === albumId);
  if (!selectedAlbum) return;

  detailTitle.textContent = selectedAlbum.title;
  detailDesc.textContent = selectedAlbum.description;
  polaroidGrid.innerHTML = "";

  selectedAlbum.photos.forEach((photo, index) => {
    const polaroid = document.createElement("article");
    polaroid.className = "polaroid-card";
    polaroid.style.setProperty("--tilt", POLAROID_TILTS[index % POLAROID_TILTS.length]);

    polaroid.innerHTML = `
      <div class="polaroid-photo-wrap">
        <img src="${photo.src}" alt="${photo.caption}" class="polaroid-photo" loading="lazy" />
      </div>
      <span class="polaroid-date">${photo.date}</span>
    `;

    // Mouse / Tap Event pada Polaroid: efek pantulan + percikan warna
    polaroid.addEventListener("click", (event) => {
      event.stopPropagation();
      polaroid.classList.remove("is-clicked");
      void polaroid.offsetWidth; // Trik reflow agar animasi bisa diputar ulang tiap diklik
      polaroid.classList.add("is-clicked");

      spawnClickParticles(event.clientX, event.clientY, 10);
    });

    polaroidGrid.appendChild(polaroid);
  });

  // Tukar tampilan dari Daftar Album ke Isi Album
  albumListView.classList.add("hidden");
  albumListView.setAttribute("aria-hidden", "true");

  albumDetailView.classList.remove("hidden");
  albumDetailView.setAttribute("aria-hidden", "false");

  // Scroll halus ke atas bagian album agar nyaman di layar HP
  document.getElementById("memory-section").scrollIntoView({ behavior: "smooth" });
}

/**
 * 4. Tombol Kembali ke Daftar Album
 */
backBtn.addEventListener("click", (event) => {
  spawnClickParticles(event.clientX, event.clientY, 6);
  albumDetailView.classList.add("hidden");
  albumDetailView.setAttribute("aria-hidden", "true");

  albumListView.classList.remove("hidden");
  albumListView.setAttribute("aria-hidden", "false");
});

/**
 * 5. Efek Animasi Percikan Partikel saat Klik (Mouse Event)
 */
function spawnClickParticles(x, y, count = 7) {
  const colors = ["#f0c5d4", "#c1e6e4", "#252022"];

  for (let i = 0; i < count; i++) {
    const particle = document.createElement("span");
    particle.className = "click-particle";

    const size = Math.floor(Math.random() * 5) + 4; // Ukuran 4px - 9px agar tetap halus
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
    const distance = Math.random() * 34 + 16;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.backgroundColor = colors[i % colors.length];
    particle.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--ty", `${Math.sin(angle) * distance}px`);

    document.body.appendChild(particle);

    // Hapus elemen partikel setelah animasi selesai supaya DOM tidak menumpuk
    particle.addEventListener("animationend", () => {
      particle.remove();
    });
  }
}

// Percikan lembut saat mengklik area kosong halaman
document.addEventListener("click", (event) => {
  if (event.target.closest("button, a, .polaroid-card")) return;
  spawnClickParticles(event.clientX, event.clientY, 5);
});

// Jalankan render pertama saat halaman dibuka
renderAlbums();