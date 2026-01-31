async function simpanTransaksi() {
  const jenis = document.getElementById("jenis").value;
  const jumlah = parseInt(document.getElementById("jumlah").value);
  const keterangan = document.getElementById("keterangan").value;

  if (!jenis || !jumlah || !keterangan) {
    alert("Lengkapi semua data");
    return;
  }

  try {
    await db.collection("keuangan").add({
      jenis: jenis, // masuk / keluar
      jumlah: jumlah,
      keterangan: keterangan,
      tanggal: firebase.firestore.FieldValue.serverTimestamp()
    });

    document.getElementById("jumlah").value = "";
    document.getElementById("keterangan").value = "";

  } catch (err) {
    alert("Gagal menyimpan");
  }
}
let totalMasuk = 0;
let totalKeluar = 0;

db.collection("keuangan")
  .orderBy("tanggal", "desc")
  .onSnapshot(snapshot => {

    totalMasuk = 0;
    totalKeluar = 0;

    const area = document.getElementById("daftarTransaksi");
    area.innerHTML = "";

    snapshot.forEach(doc => {
      const d = doc.data();

      if (d.jenis === "masuk") totalMasuk += d.jumlah;
      if (d.jenis === "keluar") totalKeluar += d.jumlah;

      area.innerHTML += `
        <div style="border-bottom:1px solid #ddd;padding:6px">
          <b>${d.jenis.toUpperCase()}</b> - Rp ${d.jumlah}<br>
          ${d.keterangan}
        </div>
      `;
    });

    document.getElementById("totalMasuk").innerText = "Rp " + totalMasuk;
    document.getElementById("totalKeluar").innerText = "Rp " + totalKeluar;
    document.getElementById("saldo").innerText = "Rp " + (totalMasuk - totalKeluar);
  });
