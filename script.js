window.addEventListener("load", function () {

    const images = [
        "foto1.jpg",
        "foto2.jpg"
    ];

    let index = 0;
    const hero = document.querySelector(".hero");

    function gantiBackground() {
        hero.style.backgroundImage =
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('" + images[index] + "')";

        index++;
        if (index >= images.length) {
            index = 0;
        }
    }

    gantiBackground();
    setInterval(gantiBackground, 3000);

});
// ambil semua container dengan class tentang-content
const tentangSection = document.querySelector('.tentang-content');

window.addEventListener('scroll', () => {
    const sectionTop = tentangSection.getBoundingClientRect().top;
    const triggerPoint = window.innerHeight - 100; // trigger sebelum sepenuhnya terlihat

    if(sectionTop < triggerPoint){
        tentangSection.classList.add('show');
    }
});
