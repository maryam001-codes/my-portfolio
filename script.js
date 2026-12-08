
// ========================================
// 1. Theme switching
// ========================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

const savedTheme = localStorage.getItem("portfolio-theme");

const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

const initialTheme =
    savedTheme || (systemPrefersDark ? "dark" : "light");


function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("portfolio-theme", theme);

    if (theme === "dark") {
        themeIcon.textContent = "☀";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );
    } else {
        themeIcon.textContent = "☾";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );
    }
}


applyTheme(initialTheme);


themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
});


// ========================================
// 2. Mobile navigation
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");


function closeMenu() {
    navMenu.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );
}


menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
    );
});


navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});


// Close the mobile menu when clicking outside it.
document.addEventListener("click", (event) => {
    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedMenuButton) {
        closeMenu();
    }
});


// ========================================
// 3. Automatic footer year
// ========================================

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();