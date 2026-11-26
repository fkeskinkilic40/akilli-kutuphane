
// =========================================
// 1. ÖRNEK KİTAP VERİLERİ
// =========================================

const books = [

    {
        id: 1,
        title: "Kürk Mantolu Madonna",
        author: "Sabahattin Ali",
        category: "Roman",
        status: "Mevcut"
    },

    {
        id: 2,
        title: "1984",
        author: "George Orwell",
        category: "Distopya",
        status: "Ödünçte"
    },

    {
        id: 3,
        title: "Küçük Prens",
        author: "Antoine de Saint-Exupéry",
        category: "Çocuk",
        status: "Mevcut"
    },

    {
        id: 4,
        title: "Suç ve Ceza",
        author: "Fyodor Dostoyevski",
        category: "Klasik",
        status: "Mevcut"
    },

    {
        id: 5,
        title: "Hayvan Çiftliği",
        author: "George Orwell",
        category: "Hiciv",
        status: "Ödünçte"
    },

    {
        id: 6,
        title: "Simyacı",
        author: "Paulo Coelho",
        category: "Roman",
        status: "Mevcut"
    },

    {
        id: 7,
        title: "Tutunamayanlar",
        author: "Oğuz Atay",
        category: "Roman",
        status: "Mevcut"
    },

    {
        id: 8,
        title: "İnce Memed",
        author: "Yaşar Kemal",
        category: "Roman",
        status: "Ödünçte"
    },

    {
        id: 9,
        title: "Sefiller",
        author: "Victor Hugo",
        category: "Klasik",
        status: "Mevcut"
    },

    {
        id: 10,
        title: "Dönüşüm",
        author: "Franz Kafka",
        category: "Novella",
        status: "Mevcut"
    }

];

// =========================================
// 2. KİTAPLARI TABLODA GÖSTERME
// =========================================

function renderBooks(tableId) {

    const tableBody = document.getElementById(tableId);

    tableBody.innerHTML = "";

    books.forEach(function (book) {

        const statusClass =
            book.status === "Mevcut"
                ? "available"
                : "borrowed";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td class="book-name">
                ${book.title}
            </td>

            <td class="book-author">
                ${book.author}
            </td>

            <td>
                <span class="category">
                    ${book.category}
                </span>
            </td>

            <td>
                <span class="status ${statusClass}">
                    <span class="status-dot"></span>
                    ${book.status}
                </span>
            </td>

            <td>
                <div class="action-buttons">

                    <button
                        type="button"
                        class="btn-edit"
                        data-id="${book.id}"
                        title="Kitabı düzenle">
                        ✎ Düzenle
                    </button>

                    <button
                        type="button"
                        class="btn-delete"
                        data-id="${book.id}"
                        title="Kitabı sil">
                        Sil
                    </button>

                </div>
            </td>
        `;

        tableBody.appendChild(row);

    });

}

// =========================================
// 3. KİTAP TABLOLARINI OLUŞTURMA
// =========================================

// Ana sayfadaki kitap listesi
renderBooks("dashboardBookList");

// Kitaplar sayfasındaki kitap listesi
renderBooks("bookList");

// =========================================
// 4. HTML ELEMANLARINI SEÇME
// =========================================

const navLinks = document.querySelectorAll(".nav-link");

const pages = document.querySelectorAll(".page");

const pageTitle = document.getElementById("pageTitle");

const sidebar = document.getElementById("sidebar");

const menuToggle = document.getElementById("menuToggle");

const overlay = document.getElementById("overlay");

// =========================================
// 5. SAYFA BAŞLIKLARI
// =========================================

const pageTitles = {

    dashboard: "Yönetim Paneli",

    books: "Kitap Yönetimi",

    members: "Üye Yönetimi",

    loans: "Ödünç İşlemleri",

    reports: "Raporlar"

};

// =========================================
// 6. SAYFA GEÇİŞ FONKSİYONU
// =========================================

function showPage(pageId) {

    // Geçerli bir sayfa olup olmadığını kontrol et
    if (!Object.hasOwn(pageTitles, pageId)) {
        pageId = "dashboard";
    }

    // Tüm sayfaları gizle
    pages.forEach(function (page) {

        page.classList.remove("active");

    });

    // Seçilen sayfayı göster
    document.getElementById(pageId)
        .classList.add("active");

    // Menüdeki aktif bağlantıyı değiştir
    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.dataset.page === pageId) {

            link.classList.add("active");

        }

    });

    // Üst menü başlığını güncelle
    pageTitle.textContent = pageTitles[pageId];

    // Mobil menüyü kapat
    closeMobileMenu();

}

// =========================================
// 7. NAVİGASYON MENÜSÜ
// =========================================

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const pageId = link.dataset.page;

        window.location.hash = pageId;

        showPage(pageId);

    });

});

// =========================================
// 8. MOBİL MENÜ
// =========================================

function openMobileMenu() {

    sidebar.classList.add("open");

    overlay.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");

}

function closeMobileMenu() {

    sidebar.classList.remove("open");

    overlay.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", function () {

    if (sidebar.classList.contains("open")) {

        closeMobileMenu();

    } else {

        openMobileMenu();

    }

});

overlay.addEventListener("click", function () {

    closeMobileMenu();

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeMobileMenu();

    }

});

window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {

        closeMobileMenu();

    }

});

// =========================================
// 9. TARAYICI SAYFA GEÇİŞLERİ
// =========================================

window.addEventListener("hashchange", function () {

    const pageId = window.location.hash.substring(1);

    showPage(pageId || "dashboard");

});

// =========================================
// 10. UYGULAMAYI BAŞLATMA
// =========================================

const initialPage = window.location.hash.substring(1);

showPage(initialPage || "dashboard");

console.log("Akıllı Kütüphane Yönetim Sistemi başlatıldı.");

// =========================================
// İLERLEYEN AŞAMALARDA EKLENECEK İŞLEMLER
// =========================================

// Kitap ekleme
// Kitap düzenleme
// Kitap silme
// Kitap arama
// Kitap filtreleme
// Dinamik istatistik hesaplama
// LocalStorage
// Üye yönetimi
// Ödünç ve iade işlemleri
// Backend bağlantısı
// Veri tabanı bağlantısı