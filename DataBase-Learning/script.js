
// DB LEARNING - JAVASCRIPT

// 1. Sistem Progres Materi
function selesaikanMateri(nomorMateri, tujuan) {

    const kunciProgres = "dbLearningMateriSelesai";
    let materiSelesai = [];

    try {
        materiSelesai = JSON.parse(
            localStorage.getItem(kunciProgres)
        ) || [];
    } catch (error) {
        materiSelesai = [];
    }

    // Tambahkan materi jika belum pernah diselesaikan
    if (!materiSelesai.includes(nomorMateri)) {
        materiSelesai.push(nomorMateri);
    }

    // Simpan progres
    localStorage.setItem(
        kunciProgres,
        JSON.stringify(materiSelesai)
    );

    console.log(
        "Progres DB Learning:",
        materiSelesai.length + "/4"
    );

    // Pindah halaman
    window.location.href = tujuan;
}

// 2. Menampilkan tanda centang pada materi yang selesai
function tampilkanStatusMateri() {

    let materiSelesai = [];

    try {
        materiSelesai = JSON.parse(
            localStorage.getItem("dbLearningMateriSelesai")
        ) || [];
    } catch (error) {
        materiSelesai = [];
    }

    document.querySelectorAll("[data-materi]").forEach(function (elemen) {

        const nomor = Number(elemen.dataset.materi);

        if (materiSelesai.includes(nomor)) {
            elemen.innerHTML = `
                <span class="ikon-centang">✓</span>
                Materi Selesai
            `;
            elemen.style.display = "inline-flex";
        }
    });
}

// 3. Animasi saat halaman dibuka
document.addEventListener("DOMContentLoaded", function () {

    console.log("DB Learning berhasil dimuat!");

     // Tampilkan status materi selesai
    tampilkanStatusMateri();

    // Animasi Hero
    const hero = document.querySelector(".hero");

    if (hero) {
        hero.style.opacity = "0";
        hero.style.transform = "translateY(20px)";

        setTimeout(function () {
            hero.style.transition = "all 0.8s ease";
            hero.style.opacity = "1";
            hero.style.transform = "translateY(0)";
        }, 100);
    }

    // 4. Efek klik pada kartu materi
    const cards = document.querySelectorAll(".materi-card");

    cards.forEach(function (card) {
        card.addEventListener("click", function () {
            const judul = card.querySelector("h4");

            if (judul) {
                console.log("Materi dipilih:", judul.textContent);
            }
        });
    });

});
