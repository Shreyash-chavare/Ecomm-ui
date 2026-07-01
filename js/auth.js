function getLoggedInUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

function getUserId() {
  return localStorage.getItem("userId");
}

function saveUserSession(user) {
  localStorage.setItem("userId", user.id);
  localStorage.setItem("user", JSON.stringify(user));
}

function logout() {
  localStorage.removeItem("userId");
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

function updateAuthNav() {
  const authNav = document.getElementById("auth-nav");
  if (!authNav) return;

  const user = getLoggedInUser();

  if (user) {
    const displayName = user.name || user.username || user.email;
    authNav.innerHTML = `
      <li class="nav-item">
        <span class="nav-link">Hi, ${displayName}</span>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="orders.html">My Orders</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="#" onclick="logout(); return false;">Logout</a>
      </li>
    `;
  } else {
    authNav.innerHTML = `
      <li class="nav-item">
        <a class="nav-link" href="login.html">Login</a>
      </li>
      <li class="nav-item">
        <a class="nav-link" href="register.html">Register</a>
      </li>
    `;
  }
}

document.addEventListener("DOMContentLoaded", updateAuthNav);
