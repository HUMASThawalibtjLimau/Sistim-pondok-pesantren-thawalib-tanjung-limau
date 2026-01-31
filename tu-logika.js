function simpanSuratMasuk() {
  const nomor = document.getElementById("noMasuk").value;
  const asal = document.getElementById("asalMasuk").value;
  const perihal = document.getElementById("perihalMasuk").value;

  if (!nomor || !asal || !perihal) {
    alert("Lengkapi data surat masuk");
    return;
  }

  db.collection("surat").add({
    jenis: "masuk",
    nomor: nomor,
    pihak: asal,
    perihal: perihal,
    tanggal: firebase.firestore.FieldValue.serverTimestamp()
  });

  document.getElementById("noMasuk").value = "";
  document.getElementById("asalMasuk").value = "";
  document.getElementById("perihalMasuk").value = "";
}
function simpanSuratKeluar() {
  const nomor = document.getElementById("noKeluar").value;
  const tujuan = document.getElementById("tujuanKeluar").value;
  const perihal = document.getElementById("perihalKeluar").value;

  if (!nomor || !tujuan || !perihal) {
    alert("Lengkapi data surat keluar");
    return;
  }

  db.collection("surat").add({
    jenis: "keluar",
    nomor: nomor,
    pihak: tujuan,
    perihal: perihal,
    tanggal: firebase.firestore.FieldValue.serverTimestamp()
  });

  document.getElementById("noKeluar").value = "";
  document.getElementById("tujuanKeluar").value = "";
  document.getElementById("perihalKeluar").value = "";
}
db.collection("surat")
  .orderBy("tanggal", "desc")
  .onSnapshot(snapshot => {
    const area = document.getElementById("daftarSurat");
    area.innerHTML = "";

    snapshot.forEach(doc => {
      const d = doc.data();
      area.innerHTML += `
        <div class="card">
          <b>${d.jenis.toUpperCase()}</b><br>
          Nomor: ${d.nomor}<br>
          Pihak: ${d.pihak}<br>
          Perihal: ${d.perihal}
        </div>
      `;
    });
  });
