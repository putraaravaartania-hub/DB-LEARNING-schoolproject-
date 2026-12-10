

// DB LEARNING - QUIZ

const KUNCI_QUIZ = "dbLearningQuiz";

/* =========================
   DATA SOAL
   tipe "pilihan": jawaban = indeks opsi yang benar (0 = A)
   tipe "isian"  : jawaban = daftar jawaban yang diterima
========================= */
const soal = [
    // ---------- PILIHAN GANDA (15) ----------
    {
        tipe: "pilihan", materi: "Materi 01",
        tanya: "Kumpulan data yang disimpan secara terstruktur dan saling berhubungan disebut...",
        opsi: ["Spreadsheet", "Database", "Browser", "Jaringan"],
        jawaban: 1
    },
    {
        tipe: "pilihan", materi: "Materi 01",
        tanya: "Perangkat lunak yang digunakan untuk mengelola database disebut...",
        opsi: ["User", "Record", "DBMS", "Field"],
        jawaban: 2
    },
    {
        tipe: "pilihan", materi: "Materi 01",
        tanya: "Urutan struktur data dalam database dari yang terbesar ke terkecil adalah...",
        opsi: [
            "Database → Tabel → Record → Field",
            "Tabel → Database → Field → Record",
            "Database → Record → Tabel → Field",
            "Field → Record → Tabel → Database"
        ],
        jawaban: 0
    },
    {
        tipe: "pilihan", materi: "Materi 01",
        tanya: "Satu baris data dalam sebuah tabel disebut...",
        opsi: ["Field", "Atribut", "Kolom", "Record"],
        jawaban: 3
    },
    {
        tipe: "pilihan", materi: "Materi 01",
        tanya: "Satu kolom yang berisi jenis informasi tertentu dalam tabel disebut...",
        opsi: ["Field", "Record", "Database", "Relasi"],
        jawaban: 0
    },
    {
        tipe: "pilihan", materi: "Materi 02",
        tanya: "MySQL, PostgreSQL, dan Oracle Database termasuk jenis database...",
        opsi: ["Hierarkis", "Relasional", "Jaringan", "NoSQL"],
        jawaban: 1
    },
    {
        tipe: "pilihan", materi: "Materi 02",
        tanya: "Database yang menyusun data seperti struktur pohon dengan hubungan induk dan anak adalah...",
        opsi: ["Database Relasional", "Database NoSQL", "Database Hierarkis", "Database Berorientasi Objek"],
        jawaban: 2
    },
    {
        tipe: "pilihan", materi: "Materi 02",
        tanya: "MongoDB, Redis, dan Cassandra adalah contoh database...",
        opsi: ["NoSQL", "Hierarkis", "Jaringan", "Relasional"],
        jawaban: 0
    },
    {
        tipe: "pilihan", materi: "Materi 03",
        tanya: "Dalam ERD, simbol belah ketupat digunakan untuk menunjukkan...",
        opsi: ["Entitas", "Atribut", "Hubungan atau relasi", "Garis penghubung"],
        jawaban: 2
    },
    {
        tipe: "pilihan", materi: "Materi 03",
        tanya: "Atribut yang berfungsi sebagai identitas unik untuk setiap record disebut...",
        opsi: ["Foreign Key", "Alternate Key", "Derived Attribute", "Primary Key"],
        jawaban: 3
    },
    {
        tipe: "pilihan", materi: "Materi 03",
        tanya: "Fungsi Foreign Key dalam database adalah...",
        opsi: [
            "Menghapus data duplikat",
            "Menghubungkan satu tabel dengan tabel lain",
            "Menyimpan data sementara",
            "Mengubah tipe data kolom"
        ],
        jawaban: 1
    },
    {
        tipe: "pilihan", materi: "Materi 03",
        tanya: "Kardinalitas 1 : M berarti...",
        opsi: [
            "Satu data berhubungan dengan satu data",
            "Banyak data berhubungan dengan banyak data",
            "Satu data berhubungan dengan banyak data",
            "Banyak data berhubungan dengan satu data saja tanpa batas"
        ],
        jawaban: 2
    },
    {
        tipe: "pilihan", materi: "Materi 03",
        tanya: "Atribut yang nilainya diperoleh dari perhitungan atribut lain disebut atribut...",
        opsi: ["Sederhana", "Komposit", "Multivalue", "Derived"],
        jawaban: 3
    },
    {
        tipe: "pilihan", materi: "Materi 04",
        tanya: "Perintah SQL yang digunakan untuk membuat tabel baru adalah...",
        opsi: ["CREATE", "ALTER", "DROP", "RENAME"],
        jawaban: 0
    },
    {
        tipe: "pilihan", materi: "Materi 04",
        tanya: "Tujuan utama normalisasi dalam database adalah...",
        opsi: [
            "Menambah jumlah tabel sebanyak mungkin",
            "Mengurangi pengulangan data dan menjaga konsistensi",
            "Mempercepat koneksi internet",
            "Menghapus semua relasi antartabel"
        ],
        jawaban: 1
    },

    // ---------- ISIAN (5) ----------
    {
        tipe: "isian", materi: "Materi 04",
        tanya: "Perintah DDL yang digunakan untuk menghapus tabel atau database adalah...",
        jawaban: ["drop", "drop table"],
        tampil: "DROP"
    },
    {
        tipe: "isian", materi: "Materi 03",
        tanya: "Atribut yang wajib memiliki nilai dan tidak boleh kosong disebut atribut...",
        jawaban: ["mandatory", "wajib"],
        tampil: "Mandatory"
    },
    {
        tipe: "isian", materi: "Materi 04",
        tanya: "Kepanjangan dari SQL adalah...",
        jawaban: ["structured query language"],
        tampil: "Structured Query Language"
    },
    {
        tipe: "isian", materi: "Materi 03",
        tanya: "Atribut yang dapat memiliki lebih dari satu nilai disebut atribut...",
        jawaban: ["multivalue", "multi value", "multi-value"],
        tampil: "Multivalue"
    },
    {
        tipe: "isian", materi: "Materi 04",
        tanya: "Proses mengatur struktur tabel agar data lebih terorganisir dan tidak berulang disebut...",
        jawaban: ["normalisasi"],
        tampil: "Normalisasi"
    }
];

/* =========================
   STATE & PENYIMPANAN
========================= */
let state = { jawaban: {}, selesai: false };

function muatState() {
    try {
        const data = JSON.parse(localStorage.getItem(KUNCI_QUIZ));
        if (data && typeof data === "object" && data.jawaban) {
            state = { jawaban: data.jawaban, selesai: !!data.selesai };
        }
    } catch (error) {
        state = { jawaban: {}, selesai: false };
    }
}

function simpanState() {
    try {
        localStorage.setItem(KUNCI_QUIZ, JSON.stringify(state));
    } catch (error) {
        console.warn("Progres quiz tidak dapat disimpan:", error);
    }
}

/* =========================
   PENILAIAN
========================= */
function normal(teks) {
    return String(teks).toLowerCase().replace(/[\s\-_.]/g, "");
}

function cekBenar(nomor) {
    const s = soal[nomor];
    const j = state.jawaban[nomor];

    if (j === undefined || j === null || j === "") return false;

    if (s.tipe === "pilihan") {
        return Number(j) === s.jawaban;
    }
    return s.jawaban.some(function (k) {
        return normal(k) === normal(j);
    });
}

function sudahDijawab(nomor) {
    const j = state.jawaban[nomor];
    return j !== undefined && j !== null && String(j).trim() !== "";
}

function hitungTerjawab() {
    let n = 0;
    for (let i = 0; i < soal.length; i++) {
        if (sudahDijawab(i)) n++;
    }
    return n;
}

/* =========================
   TAMPILAN
========================= */
const HURUF = ["A", "B", "C", "D"];
const form = document.getElementById("form-quiz");

function buatSoal() {
    form.innerHTML = "";

    soal.forEach(function (s, i) {
        const kartu = document.createElement("div");
        kartu.className = "soal-card";
        kartu.dataset.nomor = i;

        let isi = `
            <div class="soal-meta">
                <span>SOAL ${i + 1} • ${s.tipe === "pilihan" ? "PILIHAN GANDA" : "ISIAN"} • ${s.materi.toUpperCase()}</span>
                <span class="status-soal"></span>
            </div>
            <p class="soal-tanya">${i + 1}. ${s.tanya}</p>
        `;

        if (s.tipe === "pilihan") {
            s.opsi.forEach(function (teks, k) {
                isi += `
                    <label class="opsi" data-opsi="${k}">
                        <input type="radio" name="soal${i}" value="${k}">
                        <span><span class="huruf">${HURUF[k]}.</span> ${teks}</span>
                    </label>
                `;
            });
        } else {
            isi += `<input type="text" class="isian" name="soal${i}" placeholder="Ketik jawabanmu di sini">`;
        }

        kartu.innerHTML = isi;
        form.appendChild(kartu);
    });
}

function isiJawabanTersimpan() {
    soal.forEach(function (s, i) {
        if (!sudahDijawab(i)) return;

        if (s.tipe === "pilihan") {
            const radio = form.querySelector(
                `input[name="soal${i}"][value="${state.jawaban[i]}"]`
            );
            if (radio) radio.checked = true;
        } else {
            const input = form.querySelector(`input[name="soal${i}"]`);
            if (input) input.value = state.jawaban[i];
        }
    });
}

function perbaruiProgres() {
    const n = hitungTerjawab();
    document.getElementById("progres-teks").textContent =
        "Terjawab " + n + " / " + soal.length;
    document.getElementById("progres-isi").style.width =
        (n / soal.length * 100) + "%";
}

function tampilkanReview() {
    let benar = 0;

    soal.forEach(function (s, i) {
        const kartu = form.querySelector(`.soal-card[data-nomor="${i}"]`);
        const ok = cekBenar(i);
        if (ok) benar++;

        kartu.classList.add("terkunci", ok ? "benar" : "salah");
        kartu.querySelector(".status-soal").textContent = ok ? "✓ BENAR" : "✗ SALAH";

        // Kunci input
        kartu.querySelectorAll("input").forEach(function (el) {
            el.disabled = true;
        });

        if (s.tipe === "pilihan") {
            kartu.querySelectorAll(".opsi").forEach(function (label) {
                const idx = Number(label.dataset.opsi);
                if (sudahDijawab(i) && Number(state.jawaban[i]) === idx) {
                    label.classList.add("dipilih");
                }
                // Jawaban benar ditandai kuning bila user salah
                if (!ok && idx === s.jawaban) {
                    label.classList.add("kunci");
                }
            });
        } else if (!ok) {
            const kunci = document.createElement("div");
            kunci.className = "kunci-isian";
            kunci.textContent = "Jawaban benar: " + s.tampil;
            kartu.appendChild(kunci);
        }
    });

    const salah = soal.length - benar;
    const skor = Math.round(benar / soal.length * 100);

    let pesan = "Tetap semangat, coba pelajari materinya lagi.";
    if (skor >= 80) pesan = "Hebat! Pemahamanmu sudah sangat baik.";
    else if (skor >= 60) pesan = "Cukup baik, tinggal sedikit lagi.";

    const hasil = document.getElementById("hasil");
    hasil.innerHTML = `
        <p class="skor-label">SKOR AKHIR</p>
        <p class="skor-angka">${skor}</p>
        <div class="skor-rincian">
            <div class="r-benar">✓ Benar: ${benar}</div>
            <div class="r-salah">✗ Salah: ${salah}</div>
            <div class="r-total">Total: ${soal.length} soal</div>
        </div>
        <p class="skor-pesan">${pesan}</p>
    `;
    hasil.hidden = false;
}

function aturTampilan() {
    const selesai = state.selesai;

    document.getElementById("aksi-kerja").hidden = selesai;
    document.getElementById("aksi-selesai").hidden = !selesai;
    document.getElementById("progres-box").hidden = selesai;
    document.getElementById("hasil").hidden = !selesai;
}

function render() {
    buatSoal();
    isiJawabanTersimpan();
    perbaruiProgres();

    if (state.selesai) {
        tampilkanReview();
    }
    aturTampilan();
}

/* =========================
   EVENT
========================= */
// Simpan otomatis setiap jawaban berubah
form.addEventListener("input", function (e) {
    if (state.selesai) return;

    const nama = e.target.name;
    if (!nama || nama.indexOf("soal") !== 0) return;

    const nomor = Number(nama.replace("soal", ""));
    state.jawaban[nomor] = e.target.value;
    simpanState();
    perbaruiProgres();
});

// KUMPULKAN
document.getElementById("btn-kumpulkan").addEventListener("click", function () {
    const kosong = soal.length - hitungTerjawab();

    if (kosong > 0) {
        const lanjut = confirm(
            "Masih ada " + kosong + " soal yang belum dijawab " +
            "(dihitung salah). Tetap kumpulkan?"
        );
        if (!lanjut) return;
    }

    state.selesai = true;
    simpanState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// KERJAKAN NANTI
document.getElementById("btn-nanti").addEventListener("click", function () {
    simpanState();
    window.location.href = "materi.html";
});

// ULANGI QUIZ
document.getElementById("btn-ulangi").addEventListener("click", function () {
    if (!confirm("Ulangi quiz dari awal? Jawaban dan skor sebelumnya akan dihapus.")) return;

    state = { jawaban: {}, selesai: false };
    simpanState();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================
   MULAI
========================= */
document.addEventListener("DOMContentLoaded", function () {
    muatState();
    render();

    // Beri tahu user kalau progres lama dilanjutkan
    const n = hitungTerjawab();
    if (!state.selesai && n > 0) {
        const info = document.getElementById("info-lanjut");
        info.textContent = "Progres sebelumnya dilanjutkan";
        info.hidden = false;
    }
});
