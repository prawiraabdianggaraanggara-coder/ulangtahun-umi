function bukaUcapan() {

    document.getElementById("popup")
        .classList.add("show");

}


function bukaGaleri() {

    alert(
        "📸 Galeri kenangan Umi akan segera hadir 💜"
    );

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

    });