



const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const demoName = username.value.trim();

  if (demoName.length === 0) {
    message.textContent = "Please enter a demo username.";
    message.style.color = "red";
    return;
  }

  message.textContent =
    "Training completed! No passwords, OTPs or account details were collected.";

  message.style.color = "#16803c";

  form.reset();
});
