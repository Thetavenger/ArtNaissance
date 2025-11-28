document.addEventListener("DOMContentLoaded", () => {
    /* ─────────────────────────────
       SEARCH GALERI (galeri.html)
    ───────────────────────────── */
    const gallerySearch = document.getElementById("searchInput");
    const galleryCards = document.querySelectorAll("#galleryContainer .card");

    if (gallerySearch && galleryCards.length > 0) {
        gallerySearch.addEventListener("keyup", () => {
            const keyword = gallerySearch.value.toLowerCase();

            galleryCards.forEach(card => {
                const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
                const artist = card.querySelector("p")?.textContent.toLowerCase() || "";

                const match = title.includes(keyword) || artist.includes(keyword);
                card.style.display = match ? "" : "none"; // "" = kembali ke display asal (grid/flex)
            });
        });
    }

    /* 
       SEARCH PELUKIS (pelukis.html)
    */
    const artistSearch = document.getElementById("artistSearch");
    const artistCards = document.querySelectorAll(".artist-card");
    const noArtistResult = document.getElementById("noArtistResult");

    if (artistSearch && artistCards.length > 0) {
        artistSearch.addEventListener("keyup", () => {
            const keyword = artistSearch.value.toLowerCase();
            let visible = 0;

            artistCards.forEach(card => {
                const name = card.querySelector("h3")?.textContent.toLowerCase() || "";

                if (name.includes(keyword)) {
                    card.style.display = "";
                    visible++;
                } else {
                    card.style.display = "none";
                }
            });

            if (noArtistResult) {
                noArtistResult.style.display = visible === 0 ? "block" : "none";
            }
        });
    }

    /* ─────────────────────────────
       SEARCH BERANDA (index.html)
    ───────────────────────────── */
    const homeSearch = document.getElementById("homeSearch");
    const homeItems = document.querySelectorAll(
        "#highlight .card, #pelukis-terkenal .artist-card"
    );

    if (homeSearch && homeItems.length > 0) {
        homeSearch.addEventListener("keyup", () => {
            const keyword = homeSearch.value.toLowerCase();

            homeItems.forEach(item => {
                // Untuk amannya, cek semua teks di dalam card
                const text = item.textContent.toLowerCase();
                const match = text.includes(keyword);

                item.style.display = match ? "" : "none";
            });
        });
    }
});

const slider = document.getElementById("popularSlider");
const btnLeft = document.querySelector(".slider-btn.left");
const btnRight = document.querySelector(".slider-btn.right");

let position = 0;
const cardWidth = 375; // sesuaikan dengan min-width + gap
const maxPosition = -(slider.children.length - 3) * cardWidth;

btnRight.addEventListener("click", () => {
    position -= cardWidth;
    if (position < maxPosition) position = maxPosition;
    slider.style.transform = `translateX(${position}px)`;
});

btnLeft.addEventListener("click", () => {
    position += cardWidth;
    if (position > 0) position = 0;
    slider.style.transform = `translateX(${position}px)`;
});

// =========================
// Slider Artist Section
// =========================
const artistSlider = document.getElementById("artistSlider");
const artistBtnLeft = document.querySelector(".artist-left");
const artistBtnRight = document.querySelector(".artist-right");

// Jumlah card yang muncul per slide
const artistCardWidth = 390; 

artistBtnLeft.addEventListener("click", () => {
    artistSlider.scrollLeft -= artistCardWidth;
});

artistBtnRight.addEventListener("click", () => {
    artistSlider.scrollLeft += artistCardWidth;
});

// Auto slider effect
let autoArtistSlide = setInterval(() => {
    artistSlider.scrollLeft += artistCardWidth;
    if (artistSlider.scrollLeft + artistSlider.clientWidth >= artistSlider.scrollWidth) {
        artistSlider.scrollLeft = 0;
    }
}, 4000);

// ========================
// Fun Fact Single Slider
// ========================
const funfactSlider = document.getElementById("funfactSlider");
const funfactSlideCards = document.querySelectorAll(".funfact-card");
const funfactBtnLeft = document.querySelector(".funfact-left");
const funfactBtnRight = document.querySelector(".funfact-right");

let funfactIndex = 0;

function updateFunfactSlider() {
    funfactSlider.style.transform = `translateX(-${funfactIndex * 100}%)`;
}

funfactBtnRight.addEventListener("click", () => {
    funfactIndex++;
    if (funfactIndex >= funfactSlideCards.length) funfactIndex = 0;
    updateFunfactSlider();
});

funfactBtnLeft.addEventListener("click", () => {
    funfactIndex--;
    if (funfactIndex < 0) funfactIndex = funfactSlideCards.length - 1;
    updateFunfactSlider();
});

// Auto Slide (opsional)
setInterval(() => {
    funfactIndex = (funfactIndex + 1) % funfactSlideCards.length;
    updateFunfactSlider();
}, 5000);
