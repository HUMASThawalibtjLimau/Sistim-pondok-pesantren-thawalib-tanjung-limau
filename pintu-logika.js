function masuk() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  auth.signInWithEmailAndPassword(email, password)
    .then(userCred => {
      const uid = userCred.user.uid;

      db.collection("pengguna").doc(uid).get()
        .then(doc => {
          const role = doc.data().jabatan;

          if (role === "admin") {
            window.location.href = "../pusat-admin/ruang-admin.html";
          } else if (role === "pimpinan") {
            window.location.href = "../pusat-pimpinan/ruang-pimpinan.html";
          } else if (role === "bendahara") {
            window.location.href = "../pusat-bendahara/ruang-keuangan.html";
          }
        });
    })
    .catch(err => alert("Gagal login"));
}
