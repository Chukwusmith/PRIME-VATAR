
import {
  registerUser,
  loginUser,
  logoutUser,
  watchAuthState
} from "./auth.js";

// PAGE ELEMENTS
const registration = document.getElementById("registration");
const login = document.getElementById("login");
const dashboard = document.getElementById("dashboard");
const welcome = document.querySelector(".welcome-section");

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");

// SHOW A PARTICULAR PAGE
function showPage(page) {
  registration.style.display = "none";
  login.style.display = "none";
  dashboard.hidden = true;
  welcome.style.display = "none";

  if (page === "welcome") {
    welcome.style.display = "flex";
  }

  if (page === "register") {
    registration.style.display = "block";
  }

  if (page === "login") {
    login.style.display = "block";
  }

  if (page === "dashboard") {
    dashboard.hidden = false;
  }

  window.scrollTo(0, 0);
}

// WELCOME BUTTONS
showRegister.addEventListener("click", () => {
  showPage("register");
});

showLogin.addEventListener("click", () => {
  showPage("login");
});

// REGISTRATION
registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = {
    fullName: document.getElementById("fullName").value.trim(),
    websiteUsername: document.getElementById("websiteUsername").value.trim(),
    lagosUsername: document.getElementById("lagosUsername").value.trim() || "N/A",
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value,
    confirmPassword: document.getElementById("confirmPassword").value
  };

  const button = registerForm.querySelector('button[type="submit"]');

  button.disabled = true;
  button.textContent = "CREATING ACCOUNT...";

  try {
    await registerUser(data);

    alert("Your PRIME VATAR account has been created successfully!");

    registerForm.reset();
    showPage("dashboard");

  } catch (error) {
    console.error("Registration error:", error);
    alert("Registration failed: " + error.message);

  } finally {
    button.disabled = false;
    button.textContent = "CREATE ACCOUNT";
  }
});

// LOGIN
loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const button = loginForm.querySelector('button[type="submit"]');

  button.disabled = true;
  button.textContent = "LOGGING IN...";

  try {
    await loginUser(email, password);

    loginForm.reset();
    showPage("dashboard");

  } catch (error) {
    console.error("Login error:", error);
    alert("Login failed. Please check your details.");

  } finally {
    button.disabled = false;
    button.textContent = "LOGIN";
  }
});

// LOGOUT
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", async () => {
    try {
      await logoutUser();
      showPage("welcome");
    } catch (error) {
      alert("Unable to log out. Please try again.");
    }
  });
}

// CHECK LOGIN STATUS
watchAuthState((user) => {
  if (user) {
    showPage("dashboard");
  } else {
    showPage("welcome");
  }
});
