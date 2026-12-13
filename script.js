


const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  message.textContent =
    "Demo only: no account details have been sent or saved.";

  message.style.color = "#737373";
  form.reset();
});
