const openBtn = document.getElementById("openBtn");

const giftPage = document.getElementById("giftPage");
const container = document.querySelector(".container");

const gift1 = document.getElementById("gift1");
const gift2 = document.getElementById("gift2");
const gift3 = document.getElementById("gift3");

const letterPage = document.getElementById("letterPage");
const flowerPage = document.getElementById("flowerPage");
const storyPage = document.getElementById("storyPage");


// =========================
// OPEN SURPRISE
// =========================

openBtn.addEventListener("click", function () {

    container.style.display = "none";
    giftPage.style.display = "block";

    // Only Gift 1 works initially
    gift2.style.pointerEvents = "none";
    gift2.style.opacity = "0.5";

    gift3.style.pointerEvents = "none";
    gift3.style.opacity = "0.5";
});


// =========================
// GIFT 1 → LOVE LETTER
// =========================

gift1.addEventListener("click", function () {

    giftPage.style.display = "none";
    letterPage.style.display = "block";

});
// =========================
// AFTER LOVE LETTER → GIFT 2
// =========================

const nextToGift2 = document.getElementById("nextToGift2");

nextToGift2.addEventListener("click", function () {

    letterPage.style.display = "none";
    giftPage.style.display = "block";

    // Unlock Gift 2
    gift2.style.pointerEvents = "auto";
    gift2.style.opacity = "1";

    // Gift 3 still locked
    gift3.style.pointerEvents = "none";
    gift3.style.opacity = "0.5";

});


// =========================
// AFTER FLOWER → GIFT 3
// =========================

const nextToGift3 = document.getElementById("nextToGift3");

nextToGift3.addEventListener("click", function () {

    flowerPage.style.display = "none";
    giftPage.style.display = "block";

    // Unlock Gift 3
    gift3.style.pointerEvents = "auto";
    gift3.style.opacity = "1";

});

// =========================
// GIFT 2 → FLOWER
// =========================

gift2.addEventListener("click", function () {

    giftPage.style.display = "none";
    flowerPage.style.display = "block";

});


// =========================
// GIFT 3 → OUR STORY
// =========================

gift3.addEventListener("click", function () {

    giftPage.style.display = "none";
    storyPage.style.display = "block";

});