// Counter Tool

let count = 0;
function updateCounterColor() {

    let counter = document.getElementById("counterValue");

    if (count > 0) {
        counter.style.color = "green";
    }
    else {
        counter.style.color = "#172b4d";
    }
}

// Increase Counter
function increaseCounter() {
    count++;
    document.getElementById("counterValue").innerText = count;
    updateCounterColor();
}


// Decrease Counter
function decreaseCounter() {
    if (count > 0) {
        count--;
        document.getElementById("counterValue").innerText = count;
         updateCounterColor();
    }
}

// Reset Counter
function resetCounter() {
    count = 0;
    document.getElementById("counterValue").innerText = count;
     updateCounterColor();
}
// Unit Converter

function convertUnit() {

    let value = document.getElementById("convertValue").value;
    let type = document.getElementById("conversionType").value;
    let result;

    if (value === "") {
        document.getElementById("conversionResult").innerText =
            "Please enter a value.";
        return;
    }

    value = Number(value);

    if (type === "km") {
        result = value * 0.621371;
        result = result.toFixed(2) + " Miles";
    }

    else if (type === "celsius") {
        result = (value * 9 / 5) + 32;
        result = result.toFixed(2) + " °F";
    }

    else if (type === "kg") {
        result = value * 2.20462;
        result = result.toFixed(2) + " Pounds";
    }

    document.getElementById("conversionResult").innerText =
        "Result: " + result;
}
// Simple Calculator

function calculate() {

    let num1 = document.getElementById("firstNumber").value;
    let num2 = document.getElementById("secondNumber").value;
    let operation = document.getElementById("operation").value;
    let result;

    if (num1 === "" || num2 === "") {
        document.getElementById("calculatorResult").innerText =
            "Please enter both numbers.";
        return;
    }

    num1 = Number(num1);
    num2 = Number(num2);

    if (operation === "add") {
        result = num1 + num2;
    }

    else if (operation === "subtract") {
        result = num1 - num2;
    }

    else if (operation === "multiply") {
        result = num1 * num2;
    }

    else if (operation === "divide") {

        if (num2 === 0) {
            document.getElementById("calculatorResult").innerText =
                "Cannot divide by zero.";
            return;
        }

        result = num1 / num2;
    }

    document.getElementById("calculatorResult").innerText =
        "Result: " + result;
}
// Digital Clock

function updateClock() {

    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let time = hours + ":" + minutes + ":" + seconds;

    document.getElementById("digitalClock").innerText = time;

    let date = now.toDateString();

    document.getElementById("currentDate").innerText = date;
}

// Update clock every second
setInterval(updateClock, 1000);

// Show time immediately
updateClock();
// Registration Form Validation

document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("studentName").value.trim();

    let valid = true;

    // Name Validation
    if (name.length < 3 || !/^[A-Za-z ]+$/.test(name)) {
        document.getElementById("nameError").innerText =
            "Name must contain at least 3 letters.";
        valid = false;
    }
    else {
        document.getElementById("nameError").innerText = "";
    }
// Email Validation
let email = document.getElementById("studentEmail").value.trim();

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("emailError").innerText =
        "Please enter a valid email address.";
    valid = false;
}
else {
    document.getElementById("emailError").innerText = "";
}
// Phone Number Validation
let phone = document.getElementById("studentPhone").value.trim();

if (!/^[0-9]{11}$/.test(phone)) {
    document.getElementById("phoneError").innerText =
        "Phone number must contain exactly 11 digits.";
    valid = false;
}
else {
    document.getElementById("phoneError").innerText = "";
}
// Age Validation
let age = Number(document.getElementById("studentAge").value);

if (age < 16 || age > 60 || document.getElementById("studentAge").value === "") {
    document.getElementById("ageError").innerText =
        "Age must be between 16 and 60.";
    valid = false;
}
else {
    document.getElementById("ageError").innerText = "";
}
// Password Validation
let password = document.getElementById("studentPassword").value;

if (password.length < 8 ||
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/[0-9]/.test(password)) {

    document.getElementById("passwordError").innerText =
        "Password needs 8 characters, uppercase, lowercase and a number.";
    valid = false;
}
else {
    document.getElementById("passwordError").innerText = "";
}
// Confirm Password Validation
let confirmPassword = document.getElementById("confirmPassword").value;

if (confirmPassword !== password || confirmPassword === "") {
    document.getElementById("confirmPasswordError").innerText =
        "Passwords do not match.";
    valid = false;
}
else {
    document.getElementById("confirmPasswordError").innerText = "";
}
// Gender Validation
let gender = document.getElementById("studentGender").value;

if (gender === "") {
    document.getElementById("genderError").innerText =
        "Please select your gender.";
    valid = false;
}
else {
    document.getElementById("genderError").innerText = "";
}
// Study Program Validation
let program = document.getElementById("studentProgram").value;

if (program === "") {
    document.getElementById("programError").innerText =
        "Please select your study program.";
    valid = false;
}
else {
    document.getElementById("programError").innerText = "";
}
// Terms and Conditions Validation
let terms = document.getElementById("terms").checked;

if (!terms) {
    document.getElementById("termsError").innerText =
        "You must accept the Terms and Conditions.";
    valid = false;
}
else {
    document.getElementById("termsError").innerText = "";
}
// Check All Validations
if (valid) {

    let result = document.getElementById("registrationResult");

    result.innerText =
        "Registration Successful!\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Age: " + age + "\n" +
        "Gender: " + gender + "\n" +
        "Program: " + program;

    result.style.color = "green";
}
// Reset Registration Form
document.getElementById("registrationForm").addEventListener("reset", function() {

    let errorFields = [
        "nameError",
        "emailError",
        "phoneError",
        "ageError",
        "passwordError",
        "confirmPasswordError",
        "genderError",
        "programError",
        "termsError"
    ];

    errorFields.forEach(function(id) {
        document.getElementById(id).innerText = "";
    });

    document.getElementById("registrationResult").innerText = "";

});
});