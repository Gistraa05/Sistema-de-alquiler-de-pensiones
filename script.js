// Autentikasi Login Sederhana
function prosesLogin(event) {
    event.preventDefault();
    const pilihanRole = document.getElementById('pilihanRole').value;
    
    if (pilihanRole === 'admin') {
        window.location.href = 'admin.html';
    } else {
        window.location.href = 'tenant.html';
    }
}

// Simulasi Unggah Bukti
function prosesUnggah(event) {
    event.preventDefault();
    const fileBukti = document.getElementById('fileBukti');
    
    if(fileBukti.files.length > 0) {
        alert("Hebat! Bukti pembayaran berhasil dikirim ke Admin.");
        fileBukti.value = ""; // Kosongkan form
    } else {
        alert("Ups! Jangan lupa pilih file (JPG/PNG/PDF) dulu ya.");
    }
}