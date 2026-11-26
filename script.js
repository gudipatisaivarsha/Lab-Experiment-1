// Get the registration form
const registrationForm = document.getElementById("registrationForm");

// Get the form message area
const formMessage = document.getElementById("formMessage");

// Handle form submission
registrationForm.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Get student details
    const fullname = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const rollno = document.getElementById("rollno").value.trim();

    const department = document.getElementById("department").value;

    // Get selected year
    const selectedYear = document.querySelector(
        'input[name="year"]:checked'
    );

    // Get selected interests
    const selectedInterests = document.querySelectorAll(
        'input[name="interests"]:checked'
    );

    // Store selected interests
    const interests = [];

    selectedInterests.forEach(function(interest) {
        interests.push(interest.value);
    });

    // Prepare success message
    let message = "Thank you, " + fullname +
        "! Your registration was successful.";

    message += "\n\nEmail: " + email;
    message += "\nRoll Number: " + rollno;
    message += "\nDepartment: " + department;
    message += "\nYear: " + selectedYear.value;

    message += "\nSelected Interests: " +
        (interests.length > 0
            ? interests.join(", ")
            : "None selected");

    // Display confirmation
    formMessage.textContent = message;
    formMessage.style.whiteSpace = "pre-line";
    formMessage.style.color = "#5A4035";

});

// Clear message when form is reset
registrationForm.addEventListener("reset", function() {
    formMessage.textContent = "";
});
