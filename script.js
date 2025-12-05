// --- ELEMENTS ---
const signupModeBtn = document.getElementById("signupMode");
const loginModeBtn = document.getElementById("loginMode");
const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const formTitle = document.getElementById("formTitle");

const signupMsg = document.getElementById("signupMsg");
const loginMsg = document.getElementById("loginMsg");

const toLoginFromSignup = document.getElementById("toLoginFromSignup");
const toSignupFromLogin = document.getElementById("toSignupFromLogin");

// Helper to reset messages
function clearMessages() {
  signupMsg.textContent = "";
  loginMsg.textContent = "";
  signupMsg.className = "msg";
  loginMsg.className = "msg";
}

function setMessage(el, type, text) {
  el.textContent = text;
  el.className = "msg " + type;
}

// --- MODE SWITCHING ---
function showSignup() {
  clearMessages();
  signupModeBtn.classList.add("active");
  loginModeBtn.classList.remove("active");
  signupForm.classList.add("active");
  loginForm.classList.remove("active");
  formTitle.textContent = "Create your FlowTrack account";
}

function showLogin() {
  clearMessages();
  loginModeBtn.classList.add("active");
  signupModeBtn.classList.remove("active");
  loginForm.classList.add("active");
  signupForm.classList.remove("active");
  formTitle.textContent = "Sign in to FlowTrack";
}

signupModeBtn.addEventListener("click", showSignup);
loginModeBtn.addEventListener("click", showLogin);
toLoginFromSignup.addEventListener("click", showLogin);
toSignupFromLogin.addEventListener("click", showSignup);

// --- SHOW/HIDE PASSWORD (EYE ICON) ---
document.querySelectorAll(".eye-icon").forEach((eye) => {
  eye.addEventListener("click", () => {
    const targetId = eye.getAttribute("data-target");
    const input = document.getElementById(targetId);
    if (!input) return;

    if (input.type === "password") {
      input.type = "text";
      eye.textContent = "🙈";
    } else {
      input.type = "password";
      eye.textContent = "👁️";
    }
  });
});

// --- SIGNUP LOGIC ---
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearMessages();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById(
    "signupConfirmPassword"
  ).value;

  if (!name || !email || !password || !confirmPassword) {
    setMessage(signupMsg, "error", "All fields are required.");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    setMessage(signupMsg, "error", "Please enter a valid email.");
    return;
  }

  if (password.length < 8) {
    setMessage(signupMsg, "error", "Password must be at least 8 characters.");
    return;
  }

  if (password !== confirmPassword) {
    setMessage(signupMsg, "error", "Passwords do not match.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const existingUser = users.find((u) => u.email === email);

  if (existingUser) {
    setMessage(
      signupMsg,
      "error",
      "This email is already registered. Please sign in."
    );
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));

  // Auto-login immediately after signup
  localStorage.setItem("currentUser", JSON.stringify(newUser));
  setMessage(signupMsg, "success", "Workspace created! Redirecting…");

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 700);
});

// --- LOGIN LOGIC ---
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearMessages();

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    setMessage(loginMsg, "error", "Both fields are required.");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const foundUser = users.find(
    (u) => u.email === email && u.password === password
  );

  if (!foundUser) {
    setMessage(loginMsg, "error", "Invalid email or password.");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(foundUser));
  setMessage(loginMsg, "success", "Welcome back! Redirecting…");

  setTimeout(() => {
    window.location.href = "dashboard.html";
  }, 500);
});
