const contactBoxes = document.querySelectorAll(".contact-box");

// WhatsApp
contactBoxes[0].addEventListener("click", () => {
    window.open("https://wa.me/358414896615", "_blank");
});

// Telefon
contactBoxes[1].addEventListener("click", () => {
    window.location.href = "tel:+905337813169";
});

// Instagram
contactBoxes[2].addEventListener("click", () => {
    window.open("https://instagram.com/svasates", "_blank");
});

// Telegram
contactBoxes[3].addEventListener("click", () => {
    window.open("https://t.me/lowersx", "_blank");
});
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
});
