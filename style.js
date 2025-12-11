const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navbar = document.querySelector('.navbar');
<script src="script.js"></script>

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');

        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');

        // Update aria-expanded
        let expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !expanded);
    });
}

document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    reveal();
});

function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
}

// Re-run reveal once saat load halaman
window.addEventListener('load', reveal);s

// Data simulasi trip
const trips = [
  {
    id: 1,
    title: "Ijen Blue Fire Tour (2D1N)",
    description: "Pengalaman menyaksikan api biru Kawah Ijen dan menikmati sunrise dari puncak.",
    features: ["Termasuk Transportasi", "Pemandu Profesional", "Perlengkapan Safety"],
    images: [
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549887534-c1f6287e1ea9?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.5,
    reviews: 120,
    availability: "Tersedia",
    price: 750000,
    discount: 0.15, // 15% diskon
    location: { lat: -8.0583, lng: 114.242 }
  },
  {
    id: 2,
    title: "Paket Savana & Pantai (3D2N)",
    description: "Mengunjungi TN Baluran, Pantai Bama, dan berselancar di Pulau Merah.",
    features: ["Akomodasi 2 Malam", "Tiket Masuk Semua Wisata", "Makan Pagi"],
    images: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526779259212-d6f5d4d01320?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.7,
    reviews: 98,
    availability: "Hampir Penuh",
    price: 1250000,
    discount: 0,
    location: { lat: -7.937, lng: 114.257 }
  },
  {
    id: 3,
    title: "Budaya Osing & Kota (1 Hari)",
    description: "Eksplorasi Desa Adat Kemiren, Tari Gandrung, dan kuliner khas Banyuwangi.",
    features: ["Makan Siang Khas Osing", "Transportasi Lokal", "Demonstrasi Budaya"],
    images: [
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80"
    ],
    rating: 4.3,
    reviews: 88,
    availability: "Tersedia",
    price: 500000,
    discount: 0.1,
    location: { lat: -8.222, lng: 114.366 }
  }
];

// Fungsi render kartu trip
function renderTrips(filteredTrips = trips) {
  const container = document.getElementById("tripCardsContainer");
  container.innerHTML = "";

  filteredTrips.forEach(trip => {
    const discountPrice = trip.discount > 0 ? Math.round(trip.price * (1 - trip.discount)) : trip.price;

    // Slideshow images HTML
    const imagesHtml = trip.images.map((img, idx) =>
      `<img src="${img}" alt="${trip.title} image ${idx+1}" data-index="${idx}" style="${idx === 0 ? 'display:block;' : 'display:none;'}">`
    ).join("");

    // Slider controls buttons
    const controlsHtml = trip.images.length > 1 ? 
    `<div class="slider-controls" data-tripid="${trip.id}">
      ${trip.images.map((_, idx) => `<button class="${idx === 0 ? "active" : ""}" data-slide="${idx}"></button>`).join('')}
     </div>` : "";

    const cardHtml = `
      <div class="card">
        <div class="card-slider" data-tripid="${trip.id}">
          ${imagesHtml}
          ${controlsHtml}
        </div>
        <div class="card-body">
          <h3>${trip.title}</h3>
          <div class="rating">
            ${"★".repeat(Math.floor(trip.rating))}${trip.rating % 1 >= 0.5 ? "☆" : ""} ${trip.rating.toFixed(1)} (${trip.reviews} review)
          </div>
          <div class="availability" style="color:${trip.availability === "Tersedia" ? "green" : "orange"};">
            Status: ${trip.availability}
          </div>
          <p>${trip.description}</p>
          <ul>
            ${trip.features.map(f => `<li>✔️ ${f}</li>`).join('')}
          </ul>
          <div class="price">
            Rp ${discountPrice.toLocaleString()} 
            ${trip.discount > 0 ? `<span class="old-price">Rp ${trip.price.toLocaleString()}</span>` : ''}
          </div>
          <button class="btn-primary" onclick="alert('Pesanan untuk ${trip.title} berhasil dibuat!')">Pesan Trip</button>
        </div>
      </div>
    `;
    container.insertAdjacentHTML('beforeend', cardHtml);
  });

  // Setup slider event listeners setelah render
  setupSliders();
}

// Fungsi setup slider gambar tiap card
function setupSliders() {
  const sliders = document.querySelectorAll(".card-slider");

  sliders.forEach(slider => {
    const tripId = slider.getAttribute("data-tripid");
    const images = slider.querySelectorAll("img");
    const controls = slider.querySelectorAll(".slider-controls button");

    controls.forEach(button => {
      button.onclick = () => {
        const index = parseInt(button.getAttribute("data-slide"));

        images.forEach((img, i) => {
          img.style.display = i === index ? "block" : "none";
        });

        controls.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
      };
    });
  });
}

// Fungsi filter trip berdasarkan form pencarian
document.getElementById("searchTripForm").addEventListener("submit", function(e){
  e.preventDefault();
  const startDate = new Date(document.getElementById("startDate").value);
  const endDate = new Date(document.getElementById("endDate").value);
  const participants = parseInt(document.getElementById("participants").value);

  if(endDate < startDate) {
    alert("Tanggal pulang tidak boleh sebelum tanggal pergi.");
    return;
  }

  // Simulasi filter: tampilkan trip yang Tersedia dan sesuai jumlah peserta <= 4
  const filtered = trips.filter(t => t.availability === "Tersedia" && participants <= 4);

  if(filtered.length === 0) {
    alert("Maaf, tidak ada trip yang sesuai pada tanggal dan peserta yang dipilih.");
  }

  renderTrips(filtered);
});

// Inisialisasi tampilan awal semua trip
renderTrips();

// *** Peta dengan Google Maps API ***

function initMap() {
  const map = new google.maps.Map(document.getElementById("map"), {
    zoom: 9,
    center: { lat: -8.1, lng: 114.3 }, // Pusat Banyuwangi
  });

  trips.forEach(trip => {
    const marker = new google.maps.Marker({
      position: trip.location,
      map: map,
      title: trip.title,
    });

    const infoWindow = new google.maps.InfoWindow({
      content: `<h3>${trip.title}</h3><p>${trip.description}</p>`,
    });

    marker.addListener("click", () => {
      infoWindow.open(map, marker);
    });
  });
}