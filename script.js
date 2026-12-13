const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  message.textContent =
    "Training started! Remember: never share real passwords, OTPs or login codes with untrusted websites.";

  loginForm.reset();
});
