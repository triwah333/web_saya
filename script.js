// =========================================
// LET & CONST
// =========================================

let nama = "Budi";
nama = "Andi";

const kota = "Padang";

// =========================================
// ARROW FUNCTION
// =========================================

const haloSingkat = nama => `Halo ${nama}`;

// =========================================
// TEMPLATE STRING
// =========================================

let teks = `Halo ${nama}!`;

console.log(teks);

// =========================================
// DESTRUCTURING
// =========================================

let user = {
    nama: "TRIII",
    umur: 21
};

let { nama: namaUser, umur } = user;

console.log(`Nama: ${namaUser}, Umur: ${umur}`);

// =========================================
// LOCAL STORAGE
// =========================================

let daftarHobi = JSON.parse(
    localStorage.getItem("hobi")
) || [];

// =========================================
// ALERT SAAT WEBSITE DIBUKA
// =========================================

alert("Selamat datang di website saya! 🚀");

// =========================================
// TAMPILKAN NAMA
// =========================================

const tampilkanNama = () => {

    let nama = document.getElementById("namaInput").value;

    if (nama === "") {
        alert("Nama tidak boleh kosong!");
        return;
    }

    document.getElementById("hasilNama").innerHTML =
        `Halo ${nama} 👋`;
};

// =========================================
// RENDER HOBI
// =========================================

const renderHobi = () => {

    let list = document.getElementById("listHobi");

    list.innerHTML = "";

    daftarHobi.forEach((hobi, index) => {

        let li = document.createElement("li");

        li.textContent = hobi;

        li.onclick = () => {

            daftarHobi.splice(index, 1);

            localStorage.setItem(
                "hobi",
                JSON.stringify(daftarHobi)
            );

            renderHobi();
        };

        list.appendChild(li);
    });
};

// =========================================
// TAMBAH HOBI
// =========================================

const tambahHobi = () => {

    let input = document.getElementById("hobiInput");

    let hobi = input.value;

    if (hobi === "") {
        alert("Hobi tidak boleh kosong!");
        return;
    }

    daftarHobi.push(hobi);

    localStorage.setItem(
        "hobi",
        JSON.stringify(daftarHobi)
    );

    renderHobi();

    input.value = "";
};

// =========================================
// HAPUS SEMUA HOBI
// =========================================

const hapusSemua = () => {

    localStorage.removeItem("hobi");

    daftarHobi = [];

    renderHobi();
};

// =========================================
// UBAH TEKS
// =========================================

function ubahTeks() {
    document.getElementById("teks").innerHTML =
        "Teks sudah berubah! 🚀";
}

// =========================================
// UBAH WARNA BACKGROUND
// =========================================

function ubahWarna() {

    const warna1 =
        "#" + Math.floor(Math.random()*16777215).toString(16);

    const warna2 =
        "#" + Math.floor(Math.random()*16777215).toString(16);

    document.body.style.background =
        `linear-gradient(to right, ${warna1}, ${warna2})`;

}

// =========================================
// ALERT HALO
// =========================================

function halo() {
    alert("Halo TRI Wahyuni! 🔥");
}

// =========================================
// LATIHAN
// =========================================

const sapa = (nama, umur) => {
    return `Halo ${nama}, umur ${umur}`;
};

console.log(sapa("Budi", 20));

// =========================================
// TANTANGAN
// =========================================

const user2 = {
    nama: "TRIII",
    umur: 21
};

const {
    nama: nama2,
    umur: umur2
} = user2;

console.log(`Nama: ${nama2}, Umur: ${umur2}`);

// =========================================
// TAMPILKAN DATA SAAT LOAD
// =========================================

renderHobi();
