// Smooth scrolling for internal nav links (UI enhancement)
(function () {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach((link) => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const yOffset = -70;
                const y =
                    targetEl.getBoundingClientRect().top +
                    window.pageYOffset +
                    yOffset;

                window.scrollTo({
                    top: y,
                    behavior: "smooth",
                });
            }
        });
    });
})();

// Scroll reveal animation for sections & cards (purely visual)
(function () {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !revealEls.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    revealEls.forEach((el) => observer.observe(el));
})();

// Light / Dark theme toggle – UI only, no business logic
(function () {
    const body = document.body;
    const toggleBtn = document.getElementById("themeToggleBtn");
    const toggleIcon = document.getElementById("themeToggleIcon");
    if (!toggleBtn || !toggleIcon) return;

    const THEME_KEY = "giap-theme";

    function applyTheme(theme) {
        if (theme === "dark") {
            body.setAttribute("data-theme", "dark");
            toggleIcon.classList.remove("bi-moon-stars");
            toggleIcon.classList.add("bi-sun");
        } else {
            body.removeAttribute("data-theme");
            toggleIcon.classList.remove("bi-sun");
            toggleIcon.classList.add("bi-moon-stars");
        }
    }

    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") {
        applyTheme(stored);
    }

    toggleBtn.addEventListener("click", function () {
        const isDark = body.getAttribute("data-theme") === "dark";
        const next = isDark ? "light" : "dark";
        applyTheme(next);
        window.localStorage.setItem(THEME_KEY, next);
    });
})();
