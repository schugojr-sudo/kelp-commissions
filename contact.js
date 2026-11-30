const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // GET INPUT VALUES
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // GET ERROR ELEMENTS
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const subjectError = document.getElementById("subjectError");
    const messageError = document.getElementById("messageError");
    const formResult = document.getElementById("formResult");

    // CLEAR PREVIOUS ERRORS
    nameError.textContent = "";
    emailError.textContent = "";
    subjectError.textContent = "";
    messageError.textContent = "";
    formResult.textContent = "";

    let isValid = true;

    // NAME VALIDATION
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    // EMAIL VALIDATION
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // SUBJECT VALIDATION
    if (subject === "") {
        subjectError.textContent = "Please enter a subject.";
        isValid = false;
    }

    // MESSAGE VALIDATION
    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    } else if (message.length < 10) {
        messageError.textContent =
            "Your message must contain at least 10 characters.";
        isValid = false;
    }

    // DISPLAY ERRORS
    if (!isValid) {
        formResult.textContent =
            "Please check the fields and correct the errors.";

        formResult.style.color = "red";
        return;
    }

    // SUCCESS MESSAGE
    formResult.textContent =
        "Thank you, " + name +
        "! Your message has been submitted successfully.";

    formResult.style.color = "green";

    // CLEAR FORM
    contactForm.reset();

});