const forgiveBtn = document.getElementById("forgiveBtn");
const notYetBtn = document.getElementById("notYetBtn");

if (forgiveBtn) {
    forgiveBtn.addEventListener("click", () => {
        window.location.href = "main.html";
    });
}

const notYetMessages = [
    "Please 🥺",
    "Give me a chance 💕",
    "I really mean it 🥹",
    "I won’t repeat it 🙏",
    "Pretty please ❤️",
    "One more chance? 🫶"
];

let messageIndex = 0;

if (notYetBtn) {
    const changeText = () => {
        notYetBtn.innerText = notYetMessages[messageIndex];
        messageIndex = (messageIndex + 1) % notYetMessages.length;
    };

    notYetBtn.addEventListener("mouseover", changeText);
    notYetBtn.addEventListener("touchstart", changeText);
}


const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const title = document.getElementById('valentine-title')

if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        message.innerHTML = "You just made my heart so happy 💕🥰";
        title.innerHTML = "Loveeeee Youuuuuu Khuppppp 💕💕💕💕💕😚😚😚😚😚"
        yesBtn.style.display = "none";
        noBtn.style.display = "none";
    });
}

const teddyGif = document.getElementById("teddyGif");

if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        message.innerHTML = " Hi ghe kissie chal 😚 You just made my heart so happy 💕🥰";
        teddyGif.style.display = "block";
    });
}

function moveButton() {
    const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
    const y = Math.random() * (window.innerHeight - noBtn.clientHeight);

    noBtn.style.position = "absolute";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

if (noBtn) {
    noBtn.addEventListener("mouseover", moveButton);
    noBtn.addEventListener("touchstart", moveButton);
}