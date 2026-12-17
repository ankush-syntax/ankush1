// ========================
// 📩 CONTACT FORM + OTP
// ========================

function initContactForm() {
    const form = document.getElementById("contact-form");
    const thankYou = document.getElementById("thank-you");
    const sendOTPBtn = document.getElementById("send-otp");
    const otpField = document.getElementById("otp");
    const submitBtn = document.getElementById("submit-btn");

    let generatedOTP = "";

    if (!form || !thankYou || !sendOTPBtn || !otpField || !submitBtn) {
        console.warn("Contact form elements not found.");
        return;
    }

    sendOTPBtn.addEventListener("click", () => {
        const mobile = document.getElementById("mobile").value.trim();

        if (!/^\d{10}$/.test(mobile)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        generatedOTP = Math.floor(
            100000 + Math.random() * 900000
        ).toString();

        // Demo only
        alert("Your OTP is: " + generatedOTP);

        otpField.style.display = "block";
        otpField.focus();
    });

    otpField.addEventListener("input", () => {
        submitBtn.style.display =
            otpField.value === generatedOTP
                ? "inline-block"
                : "none";
    });

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: new FormData(form),
                headers: {
                    Accept: "application/json",
                },
            });

            if (!response.ok) {
                throw new Error("Failed to submit form.");
            }

            form.reset();
            form.style.display = "none";
            thankYou.classList.add("show");
        } catch (err) {
            alert(err.message);
        }
    });
}

// ========================
// 🚀 DOM Ready
// ========================

document.addEventListener("DOMContentLoaded", () => {

    initContactForm();

    // ========================
    // 🍔 Navigation
    // ========================

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");
    const navbar = document.querySelector(".navbar");

    hamburger?.addEventListener("click", () => {
        navLinks?.classList.toggle("active");

        hamburger.textContent =
            navLinks.classList.contains("active")
                ? "Ｘ"
                : "☰";
    });

    window.addEventListener("scroll", () => {
        if (!navbar) return;

        navbar.style.boxShadow =
            window.scrollY > 50
                ? "0 4px 6px rgba(0,0,0,.15)"
                : "none";
    });

    const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "gallery",
        "feedback",
        "contact"
    ];

    sections.forEach((id) => {

        const link = document.querySelector(
            `.nav-item[href="#${id}"]`
        );

        const target = document.getElementById(id);

        if (!link || !target) return;

        link.addEventListener("click", (e) => {

            e.preventDefault();

            window.scrollTo({
                top: target.offsetTop - 90,
                behavior: "smooth",
            });

            navLinks?.classList.remove("active");

            if (hamburger) {
                hamburger.textContent = "☰";
            }
        });
    });

    document
        .querySelector(".back a")
        ?.addEventListener("click", (e) => {

            e.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        });
    // ========================
    // 🖼️ GALLERY SLIDER
    // ========================

    const slider = document.getElementById("gallerySlider");
    const slides = slider ? slider.querySelectorAll(".photo") : [];
    const dotsContainer = document.getElementById("dotsContainer");

    let currentIndex = 0;
    let interval = null;

    // ✅ Fixed Bug
    let startX = 0;

    function createDots() {

        if (!dotsContainer) return;

        dotsContainer.innerHTML = "";

        slides.forEach((_, index) => {

            const dot = document.createElement("span");

            dot.textContent = index === 0 ? "●" : "○";

            dot.addEventListener("click", () => {

                clearInterval(interval);

                goToSlide(index);

                startAutoSlide();
            });

            dotsContainer.appendChild(dot);

        });

    }

    function updateDots(index) {

        if (!dotsContainer) return;

        const dots = dotsContainer.querySelectorAll("span");

        dots.forEach((dot, i) => {

            dot.textContent = i === index ? "●" : "○";

            dot.classList.toggle("active-dot", i === index);

        });

    }

    function goToSlide(index) {

        if (!slides.length) return;

        slides.forEach((slide, i) => {

            slide.classList.toggle("active", i === index);

        });

        currentIndex = index;

        updateDots(index);

    }

    function startAutoSlide() {

        if (!slides.length) return;

        clearInterval(interval);

        interval = setInterval(() => {

            currentIndex++;

            if (currentIndex >= slides.length) {

                currentIndex = 0;

            }

            goToSlide(currentIndex);

        }, 5000);

    }

    if (slider) {

        slider.addEventListener("touchstart", (e) => {

            startX = e.touches[0].clientX;

        });

        slider.addEventListener("touchend", (e) => {

            const endX = e.changedTouches[0].clientX;

            if (startX - endX > 50) {

                currentIndex++;

            }

            else if (endX - startX > 50) {

                currentIndex--;

            }

            if (currentIndex >= slides.length) {

                currentIndex = 0;

            }

            if (currentIndex < 0) {

                currentIndex = slides.length - 1;

            }

            goToSlide(currentIndex);

        });

    }

    document.addEventListener("keydown", (e) => {

        if (!slides.length) return;

        if (e.key === "ArrowRight") {

            currentIndex++;

        }

        else if (e.key === "ArrowLeft") {

            currentIndex--;

        }

        if (currentIndex >= slides.length) {

            currentIndex = 0;

        }

        if (currentIndex < 0) {

            currentIndex = slides.length - 1;

        }

        goToSlide(currentIndex);

    });

    function initGallery() {

        if (!slides.length) return;

        slides[0].classList.add("active");

        createDots();

        updateDots(0);

        startAutoSlide();

    }

    window.addEventListener("load", () => {

        setTimeout(() => {

            document.getElementById("loader")?.remove();

            const gallery = document.querySelector(".gallery");

            if (gallery) {

                gallery.style.display = "block";

            }

            initGallery();

        }, 1500);

    });

    // ========================
    // 🎯 CTA REVEAL
    // ========================

    const cta = document.getElementById("cta");

    function revealCTA() {

        if (!cta) return;

        const rect = cta.getBoundingClientRect();

        if (rect.top < window.innerHeight - 100) {

            cta.classList.add("reveal");

            window.removeEventListener("scroll", revealCTA);

        }

    }

    window.addEventListener("scroll", revealCTA);

    revealCTA();

    // ========================
    // 📄 Resume Download
    // ========================

    window.downloadAndOpen = function (event) {

        event.preventDefault();

        const link = document.createElement("a");

        link.href = "resume.pdf";

        link.download = "resume.pdf";

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        window.open("resume.pdf", "_blank");

    };

});