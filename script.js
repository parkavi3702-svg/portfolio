/* WELCOME MESSAGE */
function showMessage() {

    alert("Welcome to my Portfolio! Thank you for visiting.");

}
/* CURRENT YEAR */
let year = new Date().getFullYear();
document.getElementById("year").innerText = year;
let form = document.getElementById("contactForm");
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    let formMessage = document.getElementById("formMessage");
    if (name == "" || email == "" || message == "") {
        formMessage.innerText = "Please fill all the fields.";
        return;
    }
    if (!email.includes("@") || !email.includes(".")) {

        formMessage.innerText = "Please enter a valid email.";

        return;

    }
    formMessage.innerText =
        "Thank you " + name + "! Your message is ready.";
    form.reset();
});
/* BACK TO TOP */
function goToTop() {

    window.scrollTo(0, 0);

}
/* CERTIFICATE IMAGE VIEW */
let certificates = document.querySelectorAll(".certificate-box img");

certificates.forEach(function(image) {

    image.addEventListener("click", function() {

        window.open(image.src, "_blank");

    });
});
/* WELCOME CONSOLE MESSAGE */
console.log("My Portfolio Website Loaded Successfully!");
