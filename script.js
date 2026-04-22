// =========================
// PRELOAD AUDIO
// =========================
const sounds = {
    w: new Audio("sounds/tom-1.mp3"),
    a: new Audio("sounds/tom-2.mp3"),
    s: new Audio("sounds/tom-3.mp3"),
    d: new Audio("sounds/tom-4.mp3"),
    j: new Audio("sounds/snare.mp3"),
    k: new Audio("sounds/crash.mp3"),
    l: new Audio("sounds/kick-bass.mp3")
};

Object.values(sounds).forEach(audio => audio.load());

// =========================
// PLAY SOUND
// =========================
function playSound(key) {
    const sound = sounds[key];
    if (!sound) return;

    sound.currentTime = 0;
    sound.play().catch(err => console.log(err));
}

// =========================
// EVENT (PASTIKAN TIDAK DOBEL)
// =========================

// ambil tombol
const drums = document.querySelectorAll(".drum");

// 🔥 pakai flag biar tidak ke-attach dua kali
if (!window.drumInitialized) {

    drums.forEach(button => {
        button.addEventListener("pointerdown", function () {
            const key = this.innerText.trim().toLowerCase();
            playSound(key);
        });
    });

    document.addEventListener("keydown", function (event) {
        playSound(event.key.toLowerCase());
    });

    // tandai sudah di-setup
    window.drumInitialized = true;
}