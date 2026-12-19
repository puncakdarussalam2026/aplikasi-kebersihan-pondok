
let data = JSON.parse(
  localStorage.getItem("dataPondok") || "[]"
);

const form = document.getElementById("formKebersihan");

function simpanData() {
  localStorage.setItem("dataPondok", JSON.stringify(data));
}

function tampilkanDashboard() {
  const bersih = data.filter(x => x.status === "Bersih").length;
  const cukup = data.filter(x => x.status === "Cukup Bersih").length;
  const kotor = data.filter(x => x.status === "Kotor").length;

  document.getElementById("totalBersih").textContent = bersih;
  document.getElementById("totalCukup").textContent = cukup;
  document.getElementById("totalKotor").textContent = kotor;
  document.getElementById("totalCatatan").textContent = data.length;

  const riwayat = document.getElementById("riwayat");
  riwayat.replaceChildren();

  if (data.length === 0) {
    riwayat.textContent = "Belum ada catatan kebersihan.";
    return;
  }

  data.forEach(item => {
    const record = document.createElement("div");
    record.className = "record";

    const nama = document.createElement("b");
    nama.textContent = item.area;

    const status = document.createElement("p");
    status.textContent = "Status: " + item.status;

    const petugas = document.createElement("p");
    petugas.textContent = "Pemeriksa: " + item.petugas;

    const tanggal = document.createElement("small");
    tanggal.textContent = item.tanggal;

    record.append(nama, status, petugas, tanggal);
    riwayat.appendChild(record);
  });
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const area = document.getElementById("area").value.trim();
  const status = document.getElementById("status").value;
  const petugas = document.getElementById("petugas").value.trim();

  if (!area || !petugas) {
    alert("Lengkapi semua data!");
    return;
  }

  data.unshift({
    area: area,
    status: status,
    petugas: petugas,
    tanggal: new Date().toLocaleString("id-ID")
  });

  simpanData();
  tampilkanDashboard();
  form.reset();

  alert("Catatan berhasil disimpan!");
});

tampilkanDashboard();

// DATA KAMAR PONDOK

let kamar = JSON.parse(
  localStorage.getItem("dataKamar") || "[]"
);

function tampilkanKamar() {
  const daftar = document.getElementById("daftarKamar");
  daftar.replaceChildren();

  if (kamar.length === 0) {
    daftar.textContent = "Belum ada data kamar.";
    return;
  }

  kamar.forEach((nama, index) => {
    const item = document.createElement("div");
    item.className = "record";

    const teks = document.createElement("b");
    teks.textContent = "🏠 " + nama;

    const hapus = document.createElement("button");
    hapus.textContent = "Hapus";
    hapus.style.background = "#dc2626";

    hapus.onclick = function() {
      if (confirm("Hapus kamar " + nama + "?")) {
        kamar.splice(index, 1);

        localStorage.setItem(
          "dataKamar",
          JSON.stringify(kamar)
        );

        tampilkanKamar();
      }
    };

    item.append(teks, hapus);
    daftar.appendChild(item);
  });
}

function tambahKamar() {
  const input = document.getElementById("namaKamar");
  const nama = input.value.trim();

  if (!nama) {
    alert("Masukkan nama kamar!");
    return;
  }

  if (kamar.some(x => x.toLowerCase() === nama.toLowerCase())) {
    alert("Kamar sudah terdaftar!");
    return;
  }

  kamar.push(nama);

  localStorage.setItem(
    "dataKamar",
    JSON.stringify(kamar)
  );

  input.value = "";
  tampilkanKamar();
isiPilihanKamar();
  alert("Kamar berhasil ditambahkan!");
}

tampilkanKamar();
function isiPilihanKamar() {
  const pilihan = document.getElementById("area");

  pilihan.replaceChildren();

  const awal = document.createElement("option");
  awal.value = "";
  awal.textContent = "Pilih Kamar";
  pilihan.appendChild(awal);

  kamar.forEach(nama => {
    const opsi = document.createElement("option");
    opsi.value = nama;
    opsi.textContent = nama;
    pilihan.appendChild(opsi);
  });
}

isiPilihanKamar();
