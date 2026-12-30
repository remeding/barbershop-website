
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // ==================================
    // 1. МОБИЛЬНОЕ МЕНЮ
    // ==================================

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");
    const headerButton = document.querySelector(".header-button");

    if (menuButton && navigation) {

        function closeMenu() {
            navigation.classList.remove("active");

            if (headerButton) {
                headerButton.classList.remove("mobile-visible");
            }

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Открыть меню");
            menuButton.textContent = "☰";
        }

        menuButton.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("active");

            if (headerButton) {
                headerButton.classList.toggle("mobile-visible", isOpen);
            }

            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Закрыть меню" : "Открыть меню"
            );

            menuButton.textContent = isOpen ? "✕" : "☰";
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        if (headerButton) {
            headerButton.addEventListener("click", closeMenu);
        }

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 750) {
                closeMenu();
            }
        });
    }

    // ==================================
    // 2. АНИМАЦИЯ ПОЯВЛЕНИЯ
    // ==================================

    const animatedElements = document.querySelectorAll(
        ".service, .about, .contacts, .gallery"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        animatedElements.forEach(element => {
            element.classList.add("hidden");
            observer.observe(element);
        });

    }

    // ==================================
    // 3. ПРОВЕРКА ДАТЫ
    // ==================================

    const dateInput = document.querySelector("#bookingDate");

    function getToday() {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    if (dateInput) {
        dateInput.min = getToday();
    }

    // ==================================
    // 4. ДЕМОНСТРАЦИОННАЯ ФОРМА
    // ==================================

    const bookingForm = document.querySelector("#bookingForm");
    const bookingMessage = document.querySelector("#bookingMessage");

    if (bookingForm && bookingMessage) {

        bookingForm.addEventListener("submit", event => {

            event.preventDefault();

            if (!bookingForm.reportValidity()) {
                return;
            }

            if (dateInput && dateInput.value) {

                const selectedDate = new Date(
                    dateInput.value + "T00:00:00"
                );

                const today = new Date();
                today.setHours(0, 0, 0, 0);

                if (selectedDate < today) {
                    bookingMessage.textContent =
                        "Выбери сегодняшнюю или будущую дату.";
                    return;
                }
            }

            bookingMessage.textContent =
                "Отлично! Демонстрация формы прошла успешно. Реальная запись не создавалась.";

            bookingForm.reset();

            if (dateInput) {
                dateInput.min = getToday();
            }

        });

    }

    // ==================================
    // 5. ПЛАВНАЯ ПРОКРУТКА
    // ==================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    });

    // ==================================
    // 6. ЗАПУСК
    // ==================================

    console.log(
        "BARBER STUDIO — учебный проект успешно загружен!"
    );

});
