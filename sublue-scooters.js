const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    function setMenuOpen(isOpen) {
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
        navLinks.classList.toggle("is-open", isOpen);
    }

    menuToggle.addEventListener("click", () => {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    navLinks.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });
}

const galleryTrack = document.querySelector("[data-gallery-track]");

if (galleryTrack) {
    const cards = galleryTrack.querySelectorAll(".gallery-card");

    function scrollOneCard(direction) {
        if (cards.length < 2) return;

        const cardPitch = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
        const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
        galleryTrack.scrollBy({ left: cardPitch * direction, behavior });
    }

    document.querySelector("[data-gallery-prev]")?.addEventListener("click", () => scrollOneCard(-1));
    document.querySelector("[data-gallery-next]")?.addEventListener("click", () => scrollOneCard(1));
}

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm instanceof HTMLFormElement) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const status = contactForm.querySelector(".form-status");

        if (status) {
            status.textContent = "Форма заполнена. Для отправки заявки подключите сервис обработки формы.";
        }
    });
}
