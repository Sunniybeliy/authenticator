import "./style.css";

const loginBtn = document.getElementById("loginBtn")

loginBtn.addEventListener("click", login)

async function login() {
  const username = document.getElementById("username").value.trim()
  const password = document.getElementById("password").value.trim()
  const messageBox = document.getElementById("message")

  if (!username || !password) {
    messageBox.textContent = "Please enter both fields!"
    messageBox.className = "message error"
    return
  }

  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const text = await response.text()
    if (response.ok) {
      messageBox.textContent = text
      messageBox.className = "message success"
    } else {
      messageBox.textContent = text
      messageBox.className = "message error"
    }
  } catch (err) {
    messageBox.textContent = "Server error: " + err.message
    messageBox.className = "message error"
  }
}
