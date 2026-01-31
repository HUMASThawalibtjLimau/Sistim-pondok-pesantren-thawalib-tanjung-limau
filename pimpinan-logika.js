db.collection("pengguna")
  .where("jabatan", "==", "guru")
  .onSnapshot(s => {
    document.getElementById("jumlahGuru").innerText =
      "Guru: " + s.size;
  });

db.collection("pengguna")
  .where("jabatan", "==", "santri")
  .onSnapshot(s => {
    document.getElementById("jumlahSantri").innerText =
      "Santri: " + s.size;
  });
db.collection("kelas")
  .where("jenjang", "==", "MTs")
  .onSnapshot(s => {
    document.getElementById("kelasMTs").innerText =
      "Kelas MTs: " + s.size;
  });

db.collection("kelas")
  .where("jenjang", "==", "MA")
  .onSnapshot(s => {
    document.getElementById("kelasMA").innerText =
      "Kelas MA: " + s.size;
  });
db.collection("keuangan")
  .onSnapshot(snapshot => {
    let total = 0;
    snapshot.forEach(doc => {
      total += doc.data().jumlah;
    });

    document.getElementById("saldo").innerText =
      "Saldo: Rp " + total.toLocaleString();
  });
db.collection("buku")
  .onSnapshot(snapshot => {
    let total = 0;
    let habis = 0;

    snapshot.forEach(doc => {
      total += doc.data().stok;
      if (doc.data().stok === 0) habis++;
    });

    document.getElementById("jumlahBuku").innerText =
      "Total Buku: " + total;
    document.getElementById("stokHabis").innerText =
      "Stok Habis: " + habis;
  });
db.collection("pengguna")
  .where("statusMukim", "==", true)
  .onSnapshot(s => {
    document.getElementById("santriMukim").innerText =
      "Mukim: " + s.size;
  });

db.collection("pengguna")
  .where("statusMukim", "==", false)
  .onSnapshot(s => {
    document.getElementById("santriNonMukim").innerText =
      "Non Mukim: " + s.size;
  });
db.collection("agenda")
  .where("status", "==", "aktif")
  .onSnapshot(s => {
    document.getElementById("agenda").innerText =
      "Agenda Aktif: " + s.size;
  });
