





// ===============================
// MUSIC PLAYER
// ===============================

const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

// PLAY MUSIC
function playMusic() {

    if (!music || !musicButton) return;

    music.play()
        .then(() => {
            musicButton.innerHTML = "♫ Music On";
        })
        .catch((error) => {
            console.log("Music error:", error);
            musicButton.innerHTML = "♫ Play Our Song";
        });
}

// MUSIC ON / OFF
function toggleMusic() {

    if (!music || !musicButton) return;

    if (music.paused) {
        playMusic();
    } else {
        music.pause();
        musicButton.innerHTML = "♫ Play Our Song";
    }
}


// ===============================
// CHANGE PAGE
// ===============================

function showPage(pageNumber) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById("page" + pageNumber);

    if (nextPage) {
        nextPage.classList.add("active");
    }

    window.scrollTo(0, 0);
}


// ===============================
// START LOVE STORY
// ===============================

function startJourney() {

    showPage(2);
    playMusic();

}


// ===============================
// FLOATING HEARTS
// ===============================

function createHeart() {

    const container = document.getElementById("hearts-container");

    if (!container) return;

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}

setInterval(createHeart, 500);


// ===============================
// LOVE TIMER
// ===============================

function updateLoveTimer() {

    const startDate = new Date(2006, 11, 14, 0, 0, 0);
    const now = new Date();

    let years = now.getFullYear() - startDate.getFullYear();

    let yearStart = new Date(
        startDate.getFullYear() + years,
        startDate.getMonth(),
        startDate.getDate()
    );

    if (now < yearStart) {

        years--;

        yearStart = new Date(
            startDate.getFullYear() + years,
            startDate.getMonth(),
            startDate.getDate()
        );
    }

    let remaining = now - yearStart;

    const days = Math.floor(remaining / 86400000);
    remaining %= 86400000;

    const hours = Math.floor(remaining / 3600000);
    remaining %= 3600000;

    const minutes = Math.floor(remaining / 60000);
    remaining %= 60000;

    const seconds = Math.floor(remaining / 1000);

    const values = {
        years,
        days,
        hours,
        minutes,
        seconds
    };

    Object.entries(values).forEach(([id, value]) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }

    });
}

updateLoveTimer();
setInterval(updateLoveTimer, 1000);


// ===============================
// PHOTO GALLERY
// ===============================


let currentPhoto = 0;

function openPhoto(index) {

    const allPhotos = document.querySelectorAll(
        ".photo-gallery img"
    );

    const viewer = document.getElementById("photoViewer");
    const largePhoto = document.getElementById("largePhoto");

    if (!allPhotos.length || !viewer || !largePhoto) {
        console.error("Photo gallery elements not found!");
        return;
    }

    currentPhoto = index;

    largePhoto.src = allPhotos[currentPhoto].src;

    viewer.style.display = "flex";
    viewer.style.pointerEvents = "auto";
}

function closePhoto() {

    const viewer = document.getElementById("photoViewer");

    if (viewer) {
        viewer.style.display = "none";
        viewer.style.pointerEvents = "none";
    }
}

function changePhoto(direction) {

    const allPhotos = document.querySelectorAll(
        ".photo-gallery img"
    );

    const largePhoto = document.getElementById("largePhoto");

    if (!allPhotos.length || !largePhoto) return;

    currentPhoto =
        (currentPhoto + direction + allPhotos.length)
        % allPhotos.length;

    largePhoto.src = allPhotos[currentPhoto].src;
}
