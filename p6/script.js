console.log("file berhasil terhubung dengan script.js");

// Nama resep
const inputNamaResep = document.querySelector("#recipe-name");
const judulPratinjau = document.querySelector("#preview-title");

//3
inputNamaResep.addEventListener("input", function () {
  console.log("🍳 Pengguna sedang mengetik!");
});

//4
inputNamaResep.addEventListener("input", function () {
  // 1. Ambil nilai yang ada di input
  const teksInputan = inputNamaResep.value;

  // 2. Setel teks pratinjau = teks inputan
  judulPratinjau.textContent = teksInputan;
});

// 5
inputNamaResep.addEventListener("input", function () {
  const teksInputan = inputNamaResep.value;

  if (teksInputan === "") {
    // Jika kosong, tampilkan teks placeholder
    judulPratinjau.textContent = "Judul Resep Akan Muncul Di Sini";
  } else {
    // Jika ada isi, tampilkan isinya
    judulPratinjau.textContent = teksInputan;
  }
});

// Tugas 1
const inputWaktuPersiapan = document.querySelector("#prep-time");
const waktuPratinjau = document.querySelectorAll("#preview-time");

inputWaktuPersiapan.addEventListener("input", function () {
  const waktuInputan = inputWaktuPersiapan.value;
  const teks =
    waktuInputan === "" || waktuInputan === "0"
      ? "-- menit"
      : `${waktuInputan} menit`;
  waktuPratinjau.forEach((el) => (el.textContent = teks));
});

// Tugas 2
const inputDeskripsi = document.querySelector("#description");
const deskripsiPratinjau = document.querySelector("#preview-desc");

inputDeskripsi.addEventListener("input", function () {
  const deskripsiInputan = inputDeskripsi.value;
  deskripsiPratinjau.textContent =
    deskripsiInputan === ""
      ? "Deskripsi resep Anda akan muncul di sini"
      : deskripsiInputan;
});

// Bonus 1
const inputKesulitan = document.querySelector("#difficulty");
const kesulitanMeter = document.querySelector("#preview-difficulty");
const kesulitanText = document.querySelector("#preview-difficulty-text");

inputKesulitan.addEventListener("input", function () {
  const nilaiKesulitan = inputKesulitan.value;
  kesulitanMeter.setAttribute("value", nilaiKesulitan);

  let textKesulitan = "";
  switch (nilaiKesulitan) {
    case "1":
      textKesulitan = "Sangat Mudah";
      break;
    case "2":
      textKesulitan = "Mudah";
      break;
    case "3":
      textKesulitan = "Sedang";
      break;
    case "4":
      textKesulitan = "Sulit";
      break;
    case "5":
      textKesulitan = "Sangat Sulit";
      break;
  }

  kesulitanText.textContent = textKesulitan;
});

// Bonus 2
const inputBahanBahan = document.querySelector("#ingredients");
const bahanPratinjau = document.querySelector("#preview-ingredients-list");

inputBahanBahan.addEventListener("input", function () {
  const bahanInputan = inputBahanBahan.value;

  if (bahanInputan === "") {
    bahanPratinjau.innerHTML = "<li>Bahan-bahan akan muncul di sini</li>";
  } else {
    const bahanArray = bahanInputan
      .split("\n")
      .filter((bahan) => bahan.trim() !== "");

    let htmlList = "";
    bahanArray.forEach((bahan) => {
      const bahanBersih = bahan.trim().replace(/^-\s*/, "");
      htmlList += `<li>${bahanBersih}</li>`;
    });

    bahanPratinjau.innerHTML = htmlList;
  }
});
