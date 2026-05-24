// DressKerala Website JavaScript
// Founder: THASHREEF

document.addEventListener("DOMContentLoaded", () => {

    // Smooth button animation
    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(btn => {
        btn.addEventListener("mouseenter", () => {
            btn.style.transform = "scale(1.05)";
        });

        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "scale(1)";
        });
    });

    // Reveal animation on scroll
    const cards = document.querySelectorAll(".card");

    const revealCards = () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;

            if(cardTop < window.innerHeight - 100){
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }
        });
    };

    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(40px)";
        card.style.transition = "0.6s ease";
    });

    window.addEventListener("scroll", revealCards);
    revealCards();

});

// Current Year in Footer
const yearElement = document.getElementById("year");

if(yearElement){
    yearElement.textContent = new Date().getFullYear();
}