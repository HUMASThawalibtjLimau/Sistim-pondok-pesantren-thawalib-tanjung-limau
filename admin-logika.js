async function tambahPengguna() {
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const jabatan = document.getElementById("jabatan").value;

  if (!nama || !email || !password || !jabatan) {
    alert("Semua field wajib diisi");
    return;
  }

  try {
    // 1. Buat akun di AUTHENTICATION
    const userCred = await authKedua.createUserWithEmailAndPassword(email, password);
    const uid = userCred.user.uid;

    // 2. SIMPAN DATA PROFIL KE FIRESTORE
    await db.collection("pengguna").doc(uid).set({
      nama: nama,
      email: email,
      jabatan: jabatan,
      aktif: true,
      dibuat: new Date()
    });

    // 3. LOGOUT USER BARU (WAJIB)
    await authKedua.signOut();

    alert("Pengguna berhasil dibuat & disimpan");

    // 4. Refresh daftar
    tampilkanPengguna();

  } catch (error) {
    console.error(error);
    alert("Gagal: " + error.message);
  }
}


function tampilkanPengguna() {
  const area = document.getElementById("daftarPengguna");
  area.innerHTML = "<p>Memuat data...</p>";

  db.collection("pengguna")
    .orderBy("dibuat", "desc")
    .onSnapshot(snapshot => {
      area.innerHTML = "";

      if (snapshot.empty) {
        area.innerHTML = "<p>Belum ada pengguna</p>";
        return;
      }

      snapshot.forEach(doc => {
        const data = doc.data();

        area.innerHTML += `
          <div style="padding:10px;border-bottom:1px solid #ccc">
            <b>${data.nama}</b><br>
            ${data.email}<br>
            <small>Jabatan: ${data.jabatan}</small><br>
            <small>Status: ${data.aktif ? "Aktif" : "Nonaktif"}</small>
          </div>
        `;
      });
    });
}

// Panggil saat halaman dibuka
tampilkanPengguna();


tampilkanPengguna();
