// OPEN ANNIVERSARY SURPRISE AND START MUSIC

const openBtn = document.getElementById("openBtn");
const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const envelope = document.getElementById("envelope");
const bgMusic = document.getElementById("bgMusic");

openBtn.addEventListener("click", function () {

    envelope.classList.add("open");

    bgMusic.volume = 0.4;

    bgMusic.play().catch(error => {
        console.log("Music could not start:", error);
    });

    setTimeout(() => {

        intro.classList.add("fade-out");
        mainContent.classList.remove("hidden");

    }, 700);

});

// RELATIONSHIP COUNTER

const anniversary = new Date("2024-12-29T00:00:00");

function updateCounter() {

    const now = new Date();

    let difference = Math.max(0, now - anniversary);

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateCounter();

setInterval(updateCounter, 1000);


// FLOATING HEARTS

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (12 + Math.random() * 20) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}

setInterval(createHeart, 900);