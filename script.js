function bukaUcapan() {

    document.getElementById("popup")
        .classList.add("show");

}


// 📸 Fungsi Buka Galeri — Munculkan Foto
function bukaGaleri() {
    const foto = document.getElementById('fotoUmi');
    const tombol = foto.nextElementSibling; // ambil tombolnya
    
    if (foto.style.display === 'none') {
        foto.style.display = 'block';  // Munculkan foto
        tombol.innerText = 'Tutup';    // Ubah tulisan tombol
    } else {
        foto.style.display = 'none';   // Sembunyikan foto
        tombol.innerText = 'Lihat';    // Kembalikan tulisan tombol
    }
}

function bukaKejutan() {

    alert(
        "🎉 Kejutan untuk Umi! 💜\n\n" +
        "Semoga hari ulang tahun Umi menjadi " +
        "hari yang sangat indah dan berkesan. 🎂"
    );

}


function kirimPesan() {

    const nama = prompt(
        "Masukkan nama kamu:"
    );

    if (nama) {

        alert(
            "💜 Terima kasih, " +
            nama +
            "!\n\n" +
            "Pesan terbaik untuk Umi sudah dikirim. 🎂"
        );

    }

}


function tutupPopup() {

    document.getElementById("popup")
        .classList.remove("show");

}


/* Tutup popup jika klik di luar kotak */

document.getElementById("popup")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            tutupPopup();

        }

    });function bukaKejutan() {
    document.getElementById('kejutanOverlay').style.display = 'flex';
    buatConfetti();
}
function tutupKejutan() {
    document.getElementById('kejutanOverlay').style.display = 'none';
}
function buatConfetti() {
    const container = document.getElementById('confetti');
    container.innerHTML = '';
    const warna = ['#ffd700', '#ff69b4', '#800080', '#fff'];
    for (let i = 0; i < 100; i++) {
        const b = document.createElement('div');
        b.style.position = 'absolute';
        b.style.width = '10px';
        b.style.height = '16px';
        b.style.background = warna[Math.floor(Math.random() * warna.length)];
        b.style.left = Math.random() * 100 + '%';
        b.style.top = '-20px';
        b.style.animation = 'jatuh 3s linear forwards';
        container.appendChild(b);
    }
}
    