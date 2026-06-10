function validateForm() {

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();

  let valid = true;

  // Clear old errors
  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("passError").innerText = "";

  // 1️⃣ Name required
  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required";
    valid = false;
  }

  // 2️⃣ Email validation
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    document.getElementById("emailError").innerText = "Email is required";
    valid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById("emailError").innerText = "Invalid email format";
    valid = false;
  }

  // 3️⃣ Password strength
  if (password === "") {
    document.getElementById("passError").innerText = "Password is required";
    valid = false;
  } else if (password.length < 6) {
    document.getElementById("passError").innerText =
      "Password must be at least 6 characters";
    valid = false;
  }

  return valid; // false = form submit stop
}
