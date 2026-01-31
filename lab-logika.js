function tambahPerangkat() {
  const kode = document.getElementById("kode").value;
  const nama = document.getElementById("nama").value;
  const kondisi = document.getElementById("kondisi").value;

  if (!kode || !nama || !kondisi) {
    alert("Lengkapi data perangkat");
    return;
  }

  db.collection("perangkat").add({
    kode: kode,
    nama: nama,
    kondisi: kondisi
  });

  document.getElementById("kode").value = "";
  document.getElementById("nama").value = "";
  document.getElementById("kondisi").value = "";
}
function tambahJadwalLab() {
  const kelas = document.getElementById("kelas").value;
  const hari = document.getElementById("hari").value;
  const jam = document.getElementById("jam").value;

  if (!kelas || !hari || !jam) {
    alert("Lengkapi jadwal");
    return;
  }

  db.collection("jadwal_lab").add({
    kelas: kelas,
    hari: hari,
    jam: jam
  });

  document.getElementById("kelas").value = "";
  document.getElementById("hari").value = "";
  document.getElementById("jam").value = "";
}
db.collection("perangkat")
  .onSnapshot(snapshot => {
    const area = document.getElementById("daftarPerangkat");
    area.innerHTML = "";

    snapshot.forEach(doc => {
      const d = doc.data();
      area.innerHTML += `
        <div class="card">
          ${d.kode} - ${d.nama}<br>
          Kondisi: ${d.kondisi}
        </div>
      `;
    });
  });
db.collection("jadwal_lab")
  .orderBy("hari")
  .onSnapshot(snapshot => {
    const area = document.getElementById("daftarJadwal");
    area.innerHTML = "";

    snapshot.forEach(doc => {
      const d = doc.data();
      area.innerHTML += `
        <div class="card">
          Kelas: ${d.kelas}<br>
          ${d.hari} | ${d.jam}
        </div>
      `;
    });
  });
