
// FEATURE 1: DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }

});


// FEATURE 2: CONTACT FORM EMAIL VALIDATION

const contactForm = document.querySelector("#contact form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email address.";
        emailInput.focus();
    }

    else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        emailInput.focus();
    }

    else {
        emailError.textContent = "";
        alert("Email validation successful!");
        contactForm.reset();
    }

});

// Clear the error while the user types
emailInput.addEventListener("input", function () {
    emailError.textContent = "";
});


// FEATURE 3: BACK TO TOP BUTTON

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 200) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
