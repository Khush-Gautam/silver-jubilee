let music = document.getElementById("bgMusic");

function startStory() {

    document.getElementById("intro").style.display = "none";
    document.getElementById("gallery").style.display = "block";

    music.currentTime = 40;
    music.play();

    let p8 = document.getElementById("photo8");
    let p10 = document.getElementById("photo10");

    // // Force reflow (IMPORTANT FIX)
    // void p8.offsetWidth;

    // // Set rotation variables
    // p8.style.setProperty('--rot', '-90deg');
    // p10.style.setProperty('--rot', '90deg');

    // Show center images
    setTimeout(() => {
        p8.classList.add("show");
        p10.classList.add("show");
    }, 200);

    // Show surround images one by one
    let surrounds = document.querySelectorAll(".surround");

    surrounds.forEach((img, index) => {
        setTimeout(() => {
            img.style.opacity = "1";
        }, 2500 + index * 600);
    });

    // Ending
    setTimeout(() => {
        document.getElementById("gallery").style.display = "none";
        document.getElementById("ending").style.display = "flex";

        setTimeout(() => {
            music.pause();
        }, 6000);

    }, 16000);
}