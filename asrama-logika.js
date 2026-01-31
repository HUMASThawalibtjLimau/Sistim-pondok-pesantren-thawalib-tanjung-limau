function tambahKamar() {
  const nama = document.getElementById("namaKamar").value;
  const kapasitas = parseInt(document.getElementById("kapasitas").value);

  if (!nama || !kapasitas) {
    alert("Lengkapi data kamar");
    return;
  }

  db.collection("kamar").add({
    nama: nama,
    kapasitas: kapasitas
  });

  document.getElementById("namaKamar").value = "";
  document.getElementById("kapasitas").value = "";
}
async function tempatkanSantri() {
  const santri = document.getElementById("namaSantri").value;
  const kamar = document.getElementById("kamarTujuan").value;

  if (!santri || !kamar) {
    alert("Lengkapi data");
    return;
  }

  // Cek kamar
  const kamarSnap = await db.collection("kamar")
    .where("nama", "==", kamar)
    .get();

  if (kamarSnap.empty) {
    alert("Kamar tidak ditemukan");
    return;
  }

  const kamarDoc = kamarSnap.docs[0];
  const kamarData = kamarDoc.data();

  // Hitung penghuni
  const penghuniSnap = await db.collection("penghuni")
    .where("kamar", "==", kamar)
    .get();

  if (penghuniSnap.size >= kamarData.kapasitas) {
    alert("Kamar penuh");
    return;
  }

  db.collection("penghuni").add({
    santri: santri,
    kamar: kamar
  });

  document.getElementById("namaSantri").value = "";
  document.getElementById("kamarTujuan").value = "";
}
db.collection("kamar")
  .onSnapshot(snapshot => {
    const area = document.getElementById("daftarKamar");
    area.innerHTML = "";

    snapshot.forEach(async doc => {
      const kamar = doc.data();

      let list = "";

      const penghuniSnap = await db.collection("penghuni")
        .where("kamar", "==", kamar.nama)
        .get();

      penghuniSnap.forEach(p => {
        list += `<li>${p.data().santri}</li>`;
      });

      area.innerHTML += `
        <div class="card">
          <b>${kamar.nama}</b><br>
          Kapasitas: ${kamar.kapasitas}<br>
          Penghuni:
          <ul>${list}</ul>
        </div>
      `;
    });
  });
