const menuToggle = document.querySelector(".menu-toggle");
const menuClose = document.querySelector(".menu-close");
const navigation = document.querySelector("#navigation");

const mobileLayout = window.matchMedia(
    "(orientation: portrait), (max-width: 700px)"
);

function openMenu() {
    navigation.classList.add("is-open");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    menuClose.focus();
}

function closeMenu(restoreFocus = true) {
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");

    if (restoreFocus && mobileLayout.matches) {
        menuToggle.focus();
    }
}

menuToggle.addEventListener("click", openMenu);
menuClose.addEventListener("click", () => closeMenu());

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => closeMenu(false));
});

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        navigation.classList.contains("is-open")
    ) {
        closeMenu();
    }
});

mobileLayout.addEventListener("change", event => {
    if (!event.matches) {
        closeMenu(false);
    }
});

const menuBackdrop = document.querySelector(".menu-backdrop");

menuBackdrop.addEventListener("click", () => closeMenu());