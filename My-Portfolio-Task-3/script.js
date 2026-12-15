// Dark and Light Mode
const themeButton = document.createElement("button");
themeButton.textContent = "Dark Mode";
themeButton.id = "themeButton";
document.querySelector("header").appendChild(themeButton);

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }
});

// Email Validation
const contactForm = document.querySelector("form");
const emailInput = document.getElementById("email");

if (contactForm && emailInput) {
    const errorMessage = document.createElement("p");
    errorMessage.style.color = "red";
    emailInput.insertAdjacentElement("afterend", errorMessage);

    contactForm.addEventListener("submit", function (event) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(emailInput.value.trim())) {
            event.preventDefault();
            errorMessage.textContent = "Please enter a valid email address.";
            emailInput.focus();
        } else {
            errorMessage.textContent = "";
            event.preventDefault();
            alert("Form submitted successfully!");
        }
    });
}

// Back to Top Button
const topButton = document.createElement("button");
topButton.textContent = "Back to Top ↑";
topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});