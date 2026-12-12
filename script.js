

const demoUsername = "testuser";
const demoPassword = "Demo12345";

document.getElementById("loginForm")
  .addEventListener("submit", function(event) {
    event.preventDefault();

    const username =
      document.getElementById("username").value;

    const password =
      document.getElementById("password").value;

    const message =
      document.getElementById("message");

    if (
      username === demoUsername &&
      password === demoPassword
    ) {
      message.textContent =
        "Demo login successful!";

      message.style.color = "green";
    } else {
      message.textContent =
        "Incorrect demo credentials.";

      message.style.color = "red";
    }
  });

