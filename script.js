const giftButton = document.getElementById("giftButton");
const gift = document.getElementById("gift");

giftButton.addEventListener("click", function() {

    gift.classList.remove("hidden");

    giftButton.textContent = "Вот твой подарок! 🎁";

    giftButton.disabled = true;

});
