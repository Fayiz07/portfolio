/* ==========================================================================
   Centralized Links Configuration
   Leave any link as "" to hide its button or icon automatically.
   ========================================================================== */
const PORTFOLIO_LINKS = {
    social: {
        github: "https://github.com/Fayiz07",
        linkedin: ""
    },
    projects: {
        workhive: {
            github: "",
            live: ""
        },
        cloud: {
            github: "",
            live: ""
        },
        urbanbites: {
            github: "",
            live: ""
        },
        moviemart: {
            github: "",
            live: ""
        }
    }
};

/* Inline SVG Icons */
const ICONS = {
    github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
    linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`
};

document.addEventListener("DOMContentLoaded", () => {
    renderSocialLinks();
    renderProjectLinks();
    setupImageFallbacks();
    setupNavigation();
    setupScrollReveal();
    setupContactForm();
    setFooterYear();
});

/* Render Social Icons Only When URL Is Present */
function renderSocialLinks() {
    const containers = document.querySelectorAll("[data-social-list]");
    const entries = [
        { key: "github", label: "GitHub profile", url: PORTFOLIO_LINKS.social.github },
        { key: "linkedin", label: "LinkedIn profile", url: PORTFOLIO_LINKS.social.linkedin }
    ].filter((item) => item.url && item.url.trim() !== "");

    containers.forEach((container) => {
        const isList = container.tagName === "UL";
        container.innerHTML = "";

        entries.forEach(({ key, label, url }) => {
            const link = document.createElement("a");
            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.setAttribute("aria-label", label);
            if (!isList) {
                link.className = "social-icon-link";
            }
            link.innerHTML = ICONS[key];

            if (isList) {
                const li = document.createElement("li");
                li.appendChild(link);
                container.appendChild(li);
            } else {
                container.appendChild(link);
            }
        });
    });
}

/* Render Project GitHub / Live Buttons Only When URL Is Present */
function renderProjectLinks() {
    const linkContainers = document.querySelectorAll("[data-project-links]");

    linkContainers.forEach((container) => {
        const key = container.getAttribute("data-project-links");
        const links = PORTFOLIO_LINKS.projects[key];
        if (!links) return;

        if (links.github && links.github.trim() !== "") {
            const gh = document.createElement("a");
            gh.href = links.github;
            gh.target = "_blank";
            gh.rel = "noopener noreferrer";
            gh.className = "project-link-btn";
            gh.innerHTML = `${ICONS.github}<span>GitHub</span>`;
            container.appendChild(gh);
        }

        if (links.live && links.live.trim() !== "") {
            const live = document.createElement("a");
            live.href = links.live;
            live.target = "_blank";
            live.rel = "noopener noreferrer";
            live.className = "project-link-btn";
            live.innerHTML = `${ICONS.external}<span>Live Demo</span>`;
            container.appendChild(live);
        }
    });
}

/* Show Styled Placeholder If Project Image Is Missing */
function setupImageFallbacks() {
    const images = document.querySelectorAll(".project-img");

    images.forEach((img) => {
        const showPlaceholder = () => {
            const placeholder = img.parentElement.querySelector(".project-placeholder");
            img.hidden = true;
            if (placeholder) {
                placeholder.hidden = false;
            }
        };

        img.addEventListener("error", showPlaceholder);

        if (img.complete && img.naturalWidth === 0) {
            showPlaceholder();
        }
    });
}

/* Floating Pill Nav Hide/Show, Active Section & Mobile Drawer */
function setupNavigation() {
    const header = document.getElementById("site-header");
    const menuToggle = document.getElementById("menu-toggle");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileBackdrop = document.getElementById("mobile-backdrop");
    const allNavLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
    const sections = document.querySelectorAll("main section[id]");

    let lastScrollY = window.scrollY;
    let isDrawerOpen = false;

    const setDrawerState = (open) => {
        isDrawerOpen = open;
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        mobileDrawer.setAttribute("aria-hidden", String(!open));
        mobileDrawer.classList.toggle("open", open);
        mobileBackdrop.hidden = !open;
        document.body.style.overflow = open ? "hidden" : "";
    };

    menuToggle.addEventListener("click", () => {
        setDrawerState(!isDrawerOpen);
    });

    mobileBackdrop.addEventListener("click", () => {
        setDrawerState(false);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isDrawerOpen) {
            setDrawerState(false);
            menuToggle.focus();
        }
    });

    allNavLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (isDrawerOpen) {
                setDrawerState(false);
            }
        });
    });

    window.addEventListener(
        "scroll",
        () => {
            const currentScrollY = window.scrollY;

            // Hide header on scroll down, show on scroll up
            if (!isDrawerOpen && currentScrollY > 90) {
                if (currentScrollY > lastScrollY) {
                    header.classList.add("nav-hidden");
                } else {
                    header.classList.remove("nav-hidden");
                }
            } else {
                header.classList.remove("nav-hidden");
            }
            lastScrollY = currentScrollY;

            // Highlight active section
            let activeId = "";
            const scrollPosition = currentScrollY + window.innerHeight * 0.35;

            sections.forEach((section) => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;
                if (scrollPosition >= top && scrollPosition < bottom) {
                    activeId = section.id;
                }
            });

            allNavLinks.forEach((link) => {
                const target = link.getAttribute("data-section");
                link.classList.toggle("active", target === activeId);
            });
        },
        { passive: true }
    );
}

/* Fade-Up On Scroll (Respects prefers-reduced-motion) */
function setupScrollReveal() {
    const elements = document.querySelectorAll(".fade-up");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
        elements.forEach((el) => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
}

/* Contact Form via Web3Forms */
function setupContactForm() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit");
    if (!form) return;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        statusEl.textContent = "";
        statusEl.className = "form-status";

        const formData = new FormData(form);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const message = String(formData.get("message") || "").trim();

        if (!name || !email || !message) {
            statusEl.textContent = "Please fill in your name, email, and message.";
            statusEl.classList.add("error");
            return;
        }

        if (!emailRegex.test(email)) {
            statusEl.textContent = "Please enter a valid email address.";
            statusEl.classList.add("error");
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const result = await response.json();

            if (response.ok && result.success) {
                statusEl.textContent = "Message sent successfully! Thank you for reaching out.";
                statusEl.classList.add("success");
                form.reset();
            } else {
                statusEl.textContent = result.message || "Could not send message. Please try again.";
                statusEl.classList.add("error");
            }
        } catch (error) {
            statusEl.textContent = "Network error. Please check your connection or email me directly.";
            statusEl.classList.add("error");
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send Message";
        }
    });
}

/* Set Current Year in Footer */
function setFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}
