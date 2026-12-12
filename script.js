
const demoUsername = "testuser";
const demoPassword = "Demo12345";

function login(username, password) {
  if (
    username === demoUsername &&
    password === demoPassword
  ) {
    alert("Demo login successful!");
    return true;
  }

  alert("Incorrect demo login details.");
  return false;
}
