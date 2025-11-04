function register() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (!user || !pass) {
    showMessage("Please enter both username and password.");
    return;
  }

  localStorage.setItem(user, pass);
  showMessage("Registration successful!");
}

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  const storedPass = localStorage.getItem(user);

  if (storedPass === pass) {
    showMessage("Login successful! Redirecting...");
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  } else {
    showMessage("Invalid credentials.");
  }
}

function showMessage(msg) {
  document.getElementById("message").textContent = msg;
}