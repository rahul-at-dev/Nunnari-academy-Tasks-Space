async function signup() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const message = document.getElementById("message");

  if (!name || !email || !password || !confirmPassword) {
    message.textContent = "Please fill all fields";
    message.className = "message error";
    return;
  }

  if (password !== confirmPassword) {
    message.textContent = "Passwords do not match";
    message.className = "message error";
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      })
    });

    const data = await res.json();

    message.textContent = "Account created successfully!";
    message.className = "message success";

    console.log("Saved:", data);

  } catch (error) {
    message.textContent = "Error saving data!";
    message.className = "message error";
  }
}