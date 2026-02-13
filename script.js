const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const bouquet = document.getElementById("bouquet");
const music = document.getElementById("bgMusic");

yesBtn.addEventListener("click", () => {

    music.play();

    message.innerHTML = "You just made me the happiest man alive ❤️✨";

    bouquet.classList.add("show");

    for (let i = 0; i < 25; i++) {
        setTimeout(createHeart, i * 150);
    }
});

function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 20) + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
});
