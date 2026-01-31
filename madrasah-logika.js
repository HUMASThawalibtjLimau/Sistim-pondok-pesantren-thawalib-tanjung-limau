function loadMadrasah(jenjang) {

  // Load kelas
  db.collection("kelas")
    .where("jenjang", "==", jenjang)
    .onSnapshot(snapshot => {
      const area = document.getElementById("daftarKelas");
      area.innerHTML = "";

      snapshot.forEach(doc => {
        const d = doc.data();
        area.innerHTML += `
          <div class="card">
            <b>Kelas:</b> ${d.nama}<br>
            <b>Wali:</b> ${d.wali}<br>
            <b>Jumlah Santri:</b> ${d.jumlahSantri}
          </div>
        `;
      });
    });

  // Load guru
  db.collection("pengguna")
    .where("jabatan", "==", "guru")
    .where("jenjang", "==", jenjang)
    .onSnapshot(snapshot => {
      const area = document.getElementById("daftarGuru");
      area.innerHTML = "";

      snapshot.forEach(doc => {
        const d = doc.data();
        area.innerHTML += `
          <div class="card">
            ${d.nama} (${d.mapel})
          </div>
        `;
      });
    });
}
