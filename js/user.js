async function registerUser(user) {
  const response = await fetch(`${BASE_URL}/user/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Registration failed");
  }

  return await response.json();
}

async function loginUser(email, password) {
  const response = await fetch(`${BASE_URL}/user/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Login failed");
  }

  return await response.json();
}

async function getAllUsers() {
  const response = await fetch(`${BASE_URL}/user/allUsers`);
  if (!response.ok) throw new Error("Failed to fetch users");
  return await response.json();
}
