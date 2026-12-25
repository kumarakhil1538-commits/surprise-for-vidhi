
document.addEventListener("DOMContentLoaded", () => {
    // ELEMENTS
    const get = (id) => document.getElementById(id);

    const sections = [
        "home",
        "apology",
        "special",
        "gift",
        "secretLetter",
        "wishSection",
        "musicSection",
        "final"
    ];

    // CREATE BACKGROUND STARS
    function createStars() {
        const starsContainer = get("stars");

        if (!starsContainer) return;

        for (let i = 0; i < 65; i++) {
            const star = document.createElement("span");
            star.className = "star";

            star.style.left = `${Math.random() * 100}%`;
            star.style.top = `${Math.random() * 100}%`;
            star.style.animationDelay = `${Math.random() * 3}s`;
            star.style.animationDuration = `${2 + Math.random() * 4}s`;

            starsContainer.appendChild(star);
        }
    }

    createStars();

    // SHOW A SECTION
    function showSection(sectionId) {
        const section = get(sectionId);

        if (!section) return;

        section.classList.remove("hidden");

        setTimeout(() => {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 100);
    }

    // WELCOME BUTTON
    get("startBtn")?.addEventListener("click", () => {
        showSection("apology");
    });

    // ENVELOPE OPENING
    const envelope = get("envelope");
    let envelopeOpened = false;

    function openEnvelope() {
        if (envelopeOpened || !envelope) return;

        envelopeOpened = true;
        envelope.classList.add("open");

        const hint = get("envelopeHint");

        if (hint) {
            hint.textContent = "Your letter is opening...";
        }

        setTimeout(() => {
            get("letter")?.classList.remove("hidden");
            get("memoriesBtn")?.classList.remove("hidden");

            if (hint) {
                hint.textContent = "A message, written sincerely for you.";
            }

            get("letter")?.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 1700);
    }

    envelope?.addEventListener("click", openEnvelope);

    envelope?.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openEnvelope();
        }
    });

    // SPECIAL MESSAGES
    get("memoriesBtn")?.addEventListener("click", () => {
        showSection("special");
    });

    // OPEN GIFT SECTION
    get("surpriseBtn")?.addEventListener("click", () => {
        showSection("gift");
    });

    // GIFT BOX OPENING
    const giftBox = get("giftBoxBtn");
    let giftOpened = false;

    giftBox?.addEventListener("click", () => {
        if (giftOpened) return;

        giftOpened = true;

        giftBox.classList.add("opened");

        const hint = get("giftHint");

        if (hint) {
            hint.textContent = "A little surprise for you!";
        }

        createCelebration();

        setTimeout(() => {
            get("giftMessage")?.classList.remove("hidden");

            get("giftMessage")?.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 800);
    });

    // OPEN SECRET LETTER SECTION
    get("secretLetterBtn")?.addEventListener("click", () => {
        showSection("secretLetter");
    });

    // REVEAL SECRET LETTER
    get("readSecretBtn")?.addEventListener("click", () => {
        get("secretNote")?.classList.remove("hidden");
        get("readSecretBtn")?.classList.add("hidden");

        setTimeout(() => {
            get("secretNote")?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }, 100);
    });

    // WISH SECTION
    get("wishSectionBtn")?.addEventListener("click", () => {
        showSection("wishSection");
    });

    // REVEAL WISH
    const wishButton = get("wishBtn");
    let wishRevealed = false;

    wishButton?.addEventListener("click", () => {
        if (wishRevealed) return;

        wishRevealed = true;

        wishButton.classList.add("shine");
        get("wishMessage")?.classList.remove("hidden");

        const hint = document.querySelector(".wish-hint");

        if (hint) {
            hint.textContent = "A wish from my heart.";
        }

        createCelebration();

        setTimeout(() => {
            get("wishMessage")?.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }, 100);
    });

    // MUSIC SECTION
    get("musicSectionBtn")?.addEventListener("click", () => {
        showSection("musicSection");
    });

    // MUSIC PLAYER
    const music = get("backgroundMusic");
    const playMusicBtn = get("playMusicBtn");
    const musicIcon = get("musicIcon");
    const musicText = get("musicText");
    const musicStatus = get("musicStatus");
    const musicCover = document.querySelector(".music-cover");

    function updateMusicUI(isPlaying) {
        if (musicIcon) {
            musicIcon.textContent = isPlaying ? "Ⅱ" : "▶";
        }

        if (musicText) {
            musicText.textContent = isPlaying ? "PAUSE MUSIC" : "PLAY MUSIC";
        }

        if (musicStatus) {
            musicStatus.textContent = isPlaying
                ? "Now playing. Enjoy this little melody."
                : "Music is paused.";
        }

        musicCover?.classList.toggle("playing", isPlaying);
    }

    playMusicBtn?.addEventListener("click", async () => {
        if (!music) return;

        if (music.paused) {
            try {
                await music.play();
                updateMusicUI(true);
            } catch (error) {
                console.error("Music playback error:", error);

                if (musicStatus) {
                    musicStatus.textContent =
                        "Music could not be played. Please check the audio file.";
                }
            }
        } else {
            music.pause();
            updateMusicUI(false);
        }
    });

    music?.addEventListener("ended", () => {
        updateMusicUI(false);
    });

    music?.addEventListener("error", () => {
        if (musicStatus) {
            musicStatus.textContent =
                "Audio file not found. Please check the music file location.";
        }
    });

    // FINAL SECTION
    get("finalSectionBtn")?.addEventListener("click", () => {
        showSection("final");
    });

    // YES BUTTON
    get("yesBtn")?.addEventListener("click", () => {
        const response = get("responseMessage");

        if (!response) return;

        response.innerHTML = `
            <h3>Thank you for hearing me out. ❤️</h3>
            <p>
                It means a lot that you're open to giving this a chance.
                I want us to take things honestly, patiently, and one step at a time.
                Let's understand each other better.
            </p>
        `;

        response.classList.remove("hidden");

        createCelebration();

        response.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // NEED SOME TIME BUTTON
    get("talkBtn")?.addEventListener("click", () => {
        const response = get("responseMessage");

        if (!response) return;

        response.innerHTML = `
            <h3>That's completely okay. ♡</h3>
            <p>
                Take all the time you need, Vidhi.
                I respect your feelings and your decision.
                You don't have to rush or give an answer before you're ready.
            </p>
        `;

        response.classList.remove("hidden");

        response.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    // CELEBRATION EFFECT
    function createCelebration() {
        const symbols = ["✦", "♡", "✧", "⋆"];

        for (let i = 0; i < 24; i++) {
            const item = document.createElement("span");

            item.className = "celebration";
            item.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            item.style.left = `${Math.random() * 100}%`;
            item.style.fontSize = `${12 + Math.random() * 16}px`;

            document.body.appendChild(item);

            const duration = 1800 + Math.random() * 1800;

            const animation = item.animate(
                [
                    {
                        transform: "translateY(0) rotate(0deg)",
                        opacity: 1
                    },
                    {
                        transform: `translateY(${window.innerHeight + 100}px) rotate(360deg)`,
                        opacity: 0
                    }
                ],
                {
                    duration,
                    easing: "ease-in"
                }
            );

            animation.onfinish = () => {
                item.remove();
            };
        }
    }
});

// BACKGROUND MUSIC

const backgroundMusic = document.getElementById("backgroundMusic");
const musicStartScreen = document.getElementById("musicStartScreen");
const enterWithMusic = document.getElementById("enterWithMusic");

if (backgroundMusic && musicStartScreen && enterWithMusic) {

    // Keep the music volume low
    backgroundMusic.volume = 0.20;

    enterWithMusic.addEventListener("click", async () => {

        try {
            await backgroundMusic.play();

            musicStartScreen.classList.add("hide");

        } catch (error) {
            console.log("Music could not start:", error);
            enterWithMusic.textContent = "TAP TO TRY AGAIN ♫";
        }

    });

}