function tambahSantri() {
  const nama = document.getElementById("nama").value;
  const kelas = document.getElementById("kelas").value;
  const status = document.getElementById("status").value;

  if (!nama || !kelas || !status) {
    alert("Lengkapi data santri");
    return;
  }

  db.collection("santri").add({
    nama: nama,
    kelas: kelas,
    status: status
  });

  document.getElementById("nama").value = "";
  document.getElementById("kelas").value = "";
  document.getElementById("status").value = "";
}
db.collection("santri")
  .orderBy("kelas")
  .onSnapshot(snapshot => {
    const area = document.getElementById("daftarSantri");
    area.innerHTML = "";

    snapshot.forEach(doc => {
      const d = doc.data();
      area.innerHTML += `
        <div class="card">
          <b>${d.nama}</b><br>
          Kelas: ${d.kelas}<br>
          Status: ${d.status}
        </div>
      `;
    });
  });
function tambahPelanggaran() {
  const santri = document.getElementById("santriPelanggaran").value;
  const jenis = document.getElementById("pelanggaran").value;

  if (!santri || !jenis) {
    alert("Lengkapi data pelanggaran");
    return;
  }

  db.collection("pelanggaran").add({
    santri: santri,
    pelanggaran: jenis,
    tanggal: firebase.firestore.FieldValue.serverTimestamp()
  });

  document.getElementById("santriPelanggaran").value = "";
  document.getElementById("pelanggaran").value = "";
}
function tambahPrestasi() {
  const santri = document.getElementById("santriPrestasi").value;
  const prestasi = document.getElementById("prestasi").value;

  if (!santri || !prestasi) {
    alert("Lengkapi data prestasi");
    return;
  }

  db.collection("prestasi").add({
    santri: santri,
    prestasi: prestasi,
    tanggal: firebase.firestore.FieldValue.serverTimestamp()
  });

  document.getElementById("santriPrestasi").value = "";
  document.getElementById("prestasi").value = "";
}
