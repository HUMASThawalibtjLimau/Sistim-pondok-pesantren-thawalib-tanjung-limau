function tambahBuku() {
  const kode = document.getElementById("kode").value;
  const judul = document.getElementById("judul").value;
  const penulis = document.getElementById("penulis").value;
  const stok = parseInt(document.getElementById("stok").value);

  if (!kode || !judul || !penulis || !stok) {
    alert("Lengkapi data buku");
    return;
  }

  db.collection("buku").doc(kode).set({
    judul,
    penulis,
    stok
  });
}
function pinjamBuku() {
  const peminjam = document.getElementById("peminjam").value;
  const kodeBuku = document.getElementById("kodeBuku").value;
  const kelas = document.getElementById("kelas").value;

  const bukuRef = db.collection("buku").doc(kodeBuku);

  db.runTransaction(async (t) => {
    const doc = await t.get(bukuRef);
    if (!doc.exists) {
      alert("Buku tidak ditemukan");
      return;
    }

    const stok = doc.data().stok;
    if (stok <= 0) {
      alert("Stok habis");
      return;
    }

    t.update(bukuRef, { stok: stok - 1 });

    t.set(db.collection("peminjaman").doc(), {
      peminjam,
      kelas,
      kodeBuku,
      tanggal: new Date()
    });
  });
}
db.collection("buku")
  .onSnapshot(snapshot => {
    const area = document.getElementById("daftarBuku");
    area.innerHTML = "";

    snapshot.forEach(doc => {
      const b = doc.data();
      area.innerHTML += `
        <div class="card">
          ${doc.id} - ${b.judul}<br>
          Penulis: ${b.penulis}<br>
          Stok: ${b.stok}
        </div>
      `;
    });
  });
db.collection("peminjaman")
  .orderBy("tanggal", "desc")
  .onSnapshot(snapshot => {
    const area = document.getElementById("daftarPinjam");
    area.innerHTML = "";

    snapshot.forEach(doc => {
      const p = doc.data();
      area.innerHTML += `
        <div class="card">
          ${p.peminjam} (${p.kelas})<br>
          Buku: ${p.kodeBuku}<br>
          ${p.tanggal.toDate().toLocaleDateString()}
        </div>
      `;
    });
  });
