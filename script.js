// =====================================
// ELEMENTS
// =====================================

const openDiary = document.getElementById("openDiary");
const startBook = document.getElementById("startBook");

const letterScreen = document.getElementById("letter-screen");
const cover = document.getElementById("cover");
const bookSection = document.getElementById("bookSection");

const music = document.getElementById("bgMusic");
const toggleMusic = document.getElementById("toggleMusic");

const pages = document.querySelectorAll(".page");
const pageCounter = document.getElementById("pageCounter");

let currentPage = 0;
let touchStartX = 0;

// =====================================
// LOADER
// =====================================

window.addEventListener("load", () => {

    setTimeout(() => {

        const loader =
            document.getElementById("loader");

        if (loader) {

            loader.style.opacity = "0";

            setTimeout(() => {

                loader.style.display = "none";

            }, 800);

        }

    }, 2500);

});

// =====================================
// OPEN LETTER
// =====================================

openDiary?.addEventListener("click", () => {

    letterScreen.style.display = "none";

    cover.classList.remove("hidden");

    music.play().catch(() => {});

});

// =====================================
// START BOOK
// =====================================

startBook?.addEventListener("click", () => {

    cover.style.display = "none";

    bookSection.classList.remove("hidden");

    showPage(0);

});

// =====================================
// MUSIC PLAYER
// =====================================

toggleMusic?.addEventListener("click", () => {

    if (music.paused) {

        music.play();

        toggleMusic.innerHTML = "🎵";

    } else {

        music.pause();

        toggleMusic.innerHTML = "🔇";

    }

});

// =====================================
// PAGE SYSTEM
// =====================================

function showPage(index) {

    pages.forEach(page => {

        page.classList.remove("active");

    });

    pages[index].classList.add("active");

    updateCounter();

    runTypeWriter();

}

// =====================================
// PAGE COUNTER
// =====================================

function updateCounter() {

    if (!pageCounter) return;

    pageCounter.innerText =
        `${currentPage + 1} / ${pages.length}`;

}

// =====================================
// BUTTON NAVIGATION
// =====================================

document
.getElementById("nextBtn")
?.addEventListener("click", () => {

    if (currentPage < pages.length - 1) {

        currentPage++;

        showPage(currentPage);

    }

});

document
.getElementById("prevBtn")
?.addEventListener("click", () => {

    if (currentPage > 0) {

        currentPage--;

        showPage(currentPage);

    }

});

// =====================================
// SWIPE MOBILE
// =====================================

document.addEventListener("touchstart", (e) => {

    touchStartX =
        e.touches[0].clientX;

});

document.addEventListener("touchend", (e) => {

    const touchEndX =
        e.changedTouches[0].clientX;

    const diff =
        touchStartX - touchEndX;

    if (diff > 80) {

        if (currentPage < pages.length - 1) {

            currentPage++;

            showPage(currentPage);

        }

    }

    if (diff < -80) {

        if (currentPage > 0) {

            currentPage--;

            showPage(currentPage);

        }

    }

});

// =====================================
// TYPEWRITER EFFECT
// =====================================

function runTypeWriter() {

    const target =
        document.querySelector(
            ".page.active .typing"
        );

    if (!target) return;

    const text =
        target.dataset.text;

    target.innerHTML = "";

    let i = 0;

    function typing() {

        if (i < text.length) {

            target.innerHTML +=
                text.charAt(i);

            i++;

            setTimeout(
                typing,
                25
            );

        }

    }

    typing();

}

// =====================================
// SAKURA PREMIUM
// =====================================

function createSakura() {

    const sakura =
        document.createElement("div");

    sakura.innerHTML = "🌸";

    sakura.style.position = "fixed";

    sakura.style.left =
        Math.random() * 100 + "vw";

    sakura.style.top = "-50px";

    sakura.style.fontSize =
        Math.random() * 20 + 20 + "px";

    sakura.style.zIndex = "1";

    sakura.style.pointerEvents = "none";

    document.body.appendChild(sakura);

    sakura.animate(

        [

            {
                transform:
                    "translateY(0) rotate(0deg)"
            },

            {
                transform:
                    `translateY(${window.innerHeight + 100}px)
                    translateX(${Math.random() * 300 - 150}px)
                    rotate(720deg)`
            }

        ],

        {

            duration:
                Math.random() * 5000 + 7000,

            easing: "linear"

        }

    );

    setTimeout(() => {

        sakura.remove();

    }, 12000);

}

setInterval(createSakura, 350);

// =====================================
// HEARTS PREMIUM
// =====================================

function createHeart() {

    const heart =
        document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.bottom = "-50px";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "2";

    document.body.appendChild(heart);

    heart.animate(

        [

            {
                transform:
                    "translateY(0) scale(.5)",
                opacity: 0
            },

            {
                transform:
                    `translateY(-120vh)
                    translateX(${Math.random() * 100 - 50}px)
                    scale(1.2)`,

                opacity: 1
            }

        ],

        {

            duration:
                Math.random() * 5000 + 5000,

            easing: "ease-out"

        }

    );

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 700);

// =====================================
// CURSOR SPARKLE
// =====================================

document.addEventListener("mousemove", (e) => {

    const spark =
        document.createElement("div");

    spark.innerHTML = "✨";

    spark.style.position = "fixed";

    spark.style.left =
        e.clientX + "px";

    spark.style.top =
        e.clientY + "px";

    spark.style.pointerEvents =
        "none";

    spark.style.zIndex = "9999";

    document.body.appendChild(spark);

    spark.animate(

        [

            {
                opacity: 1
            },

            {
                opacity: 0,
                transform:
                    "translateY(-20px)"
            }

        ],

        {

            duration: 800

        }

    );

    setTimeout(() => {

        spark.remove();

    }, 800);

});

// =====================================
// CONFETTI
// =====================================

function launchConfetti() {

    for (let i = 0; i < 250; i++) {

        const confetti =
            document.createElement("div");

        confetti.style.position = "fixed";

        confetti.style.width = "10px";
        confetti.style.height = "10px";

        confetti.style.borderRadius = "50%";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-20px";

        confetti.style.background =
            `hsl(${Math.random() * 360},
            100%,70%)`;

        document.body.appendChild(confetti);

        confetti.animate(

            [

                {
                    transform:
                        "translateY(0)"
                },

                {
                    transform:
                        `translateY(${window.innerHeight + 100}px)
                        translateX(${Math.random() * 400 - 200}px)`
                }

            ],

            {

                duration:
                    Math.random() * 3000 + 2000

            }

        );

        setTimeout(() => {

            confetti.remove();

        }, 5000);

    }

}

// =====================================
// FIREWORK
// =====================================

function firework() {

    for (let i = 0; i < 80; i++) {

        const particle =
            document.createElement("div");

        particle.style.position = "fixed";

        particle.style.width = "8px";
        particle.style.height = "8px";

        particle.style.borderRadius = "50%";

        particle.style.left = "50vw";
        particle.style.top = "50vh";

        particle.style.background =
            `hsl(${Math.random() * 360},
            100%,60%)`;

        document.body.appendChild(particle);

        const x =
            Math.random() * 600 - 300;

        const y =
            Math.random() * 600 - 300;

        particle.animate(

            [

                {
                    transform:
                        "translate(0,0)"
                },

                {
                    transform:
                        `translate(${x}px,${y}px)`
                }

            ],

            {

                duration: 1500

            }

        );

        setTimeout(() => {

            particle.remove();

        }, 1500);

    }

}

// =====================================
// CELEBRATE BUTTON
// =====================================

document.addEventListener("click", (e) => {

    if (e.target.id === "celebrateBtn") {

        launchConfetti();

        setTimeout(firework, 500);
        setTimeout(firework, 1200);
        setTimeout(firework, 2000);

    }

});

// =====================================
// INITIALIZE
// =====================================

showPage(0);
updateCounter();