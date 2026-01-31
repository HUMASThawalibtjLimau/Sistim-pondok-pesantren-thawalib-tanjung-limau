function tambahMapel(jenjang) {
  const mapel = document.getElementById("mapel").value;

  if (!mapel) {
    alert("Isi nama mapel");
    return;
  }

  db.collection("mapel").add({
    nama: mapel,
    jenjang: jenjang
  });

  document.getElementById("mapel").value = "";
}
function simpanJadwal(jenjang) {
  const kelas = document.getElementById("kelas").value;
  const hari = document.getElementById("hari").value;
  const jam = document.getElementById("jam").value;
  const guru = document.getElementById("guru").value;

  if (!kelas || !hari || !jam || !guru) {
    alert("Lengkapi semua data");
    return;
  }

  db.collection("jadwal").add({
    jenjang: jenjang,
    kelas: kelas,
    hari: hari,
    jam: jam,
    guru: guru
  });

  document.getElementById("kelas").value = "";
  document.getElementById("hari").value = "";
  document.getElementById("jam").value = "";
  document.getElementById("guru").value = "";
}
function loadKurikulum(jenjang) {

  db.collection("mapel")
    .where("jenjang", "==", jenjang)
    .onSnapshot(snapshot => {
      const area = document.getElementById("daftarMapel");
      area.innerHTML = "";

      snapshot.forEach(doc => {
        area.innerHTML += `<div class="item">${doc.data().nama}</div>`;
      });
    });

  db.collection("jadwal")
    .where("jenjang", "==", jenjang)
    .onSnapshot(snapshot => {
      const area = document.getElementById("daftarJadwal");
      area.innerHTML = "";

      snapshot.forEach(doc => {
        const d = doc.data();
        area.innerHTML += `
          <div class="item">
            ${d.kelas} | ${d.hari} | ${d.jam}<br>
            Guru: ${d.guru}
          </div>
        `;
      });
    });
}
