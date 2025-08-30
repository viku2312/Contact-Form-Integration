const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMsg = document.getElementById("successMsg");

function showError(input, message) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error");
  error.innerText = message;
  error.style.display = "block";
}

function clearError(input) {
  const formGroup = input.parentElement;
  const error = formGroup.querySelector(".error");
  error.innerText = "";
  error.style.display = "none";
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    valid = false;
  } else {
    clearError(nameInput);
  }

  // Email validation
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    valid = false;
  } else if (!validateEmail(emailInput.value.trim())) {
    showError(emailInput, "Enter a valid email");
    valid = false;
  } else {
    clearError(emailInput);
  }

  // Message validation
  if (messageInput.value.trim() === "") {
    showError(messageInput, "Message is required");
    valid = false;
  } else {
    clearError(messageInput);
  }

  if (valid) {
    successMsg.innerText = "✅ Your message has been sent!";
    form.reset();
  }
});
