// ===============================
// Dark / Light Mode Toggle
// ===============================

const themeBtn = document.getElementById("themeBtn");

let darkMode = true;

themeBtn.addEventListener("click", () => {

    if (darkMode) {

        document.body.style.background = "#f8fafc";
        document.body.style.color = "#111827";

        document.querySelector("header").style.background = "#ffffff";
        document.querySelector("footer").style.background = "#ffffff";

        document.querySelectorAll(".card").forEach(card => {
            card.style.background = "#ffffff";
            card.style.color = "#111827";
            card.style.boxShadow = "0 5px 15px rgba(0,0,0,.15)";
        });

        document.querySelectorAll("nav a").forEach(link => {
            link.style.color = "#111827";
        });

        themeBtn.textContent = "☀️";

    } else {

        document.body.style.background = "#0f172a";
        document.body.style.color = "#ffffff";

        document.querySelector("header").style.background = "#111827";
        document.querySelector("footer").style.background = "#111827";

        document.querySelectorAll(".card").forEach(card => {
            card.style.background = "#1e293b";
            card.style.color = "#ffffff";
            card.style.boxShadow = "none";
        });

        document.querySelectorAll("nav a").forEach(link => {
            link.style.color = "#ffffff";
        });

        themeBtn.textContent = "🌙";
    }

    darkMode = !darkMode;
});

// ===============================
// Smooth Scrolling
// ===============================

document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});

// ===============================
// Scroll Animation
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all .8s ease";

    observer.observe(section);

});

// ===============================
// Active Navigation Highlight
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// Hero Text Typing Animation
// ===============================

const title = document.querySelector(".hero h1");

const text = "Hello, I'm Yokesh V";

let index = 0;

title.textContent = "";

function typeWriter() {

    if (index < text.length) {

        title.textContent += text.charAt(index);

        index++;

        setTimeout(typeWriter, 90);

    }

}

typeWriter();

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("button");

topBtn.innerHTML = "⬆";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.padding = "12px 16px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.cursor = "pointer";
topBtn.style.background = "#38bdf8";
topBtn.style.color = "#fff";
topBtn.style.display = "none";
topBtn.style.fontSize = "18px";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});