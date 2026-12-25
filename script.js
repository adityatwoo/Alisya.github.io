
function kejutan() {

    // Menampilkan ucapan
    document.getElementById("ucapan").innerHTML =
        "🎉 Selamat Ulang Tahun! 🎂<br><br>" +
        "Semoga setiap langkahmu dipenuhi kebahagiaan." +
        " Jangan pernah berhenti bermimpi dan menjadi " +
        "versi terbaik dari dirimu sendiri. ❤️<br><br>" +
        "Have a wonderful birthday! 🥳";

    // Membuat confetti
    const warna = [
        "#ff4d6d",
        "#ffd166",
        "#ffffff",
        "#06d6a0",
        "#c77dff"
    ];

    for (let i = 0; i < 80; i++) {

        let confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            warna[Math.floor(Math.random() * warna.length)];

        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        document.getElementById("confetti")
            .appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4500);
    }

}
