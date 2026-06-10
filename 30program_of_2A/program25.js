fetch("https://api.github.com/users")
.then(response => response.json())
.then(data => {
    let output = "";

    data.forEach(user => {
        output += `
            <div class="user-card">
                <img src="${user.avatar_url}">
                <p>${user.login}</p>
                <a href="${user.html_url}" target="_blank">View Profile</a>
            </div>
        `;
    });

    document.getElementById("user-container").innerHTML = output;
})
.catch(error => {
    console.log("Error:", error);
});
const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

// load saved theme
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
  toggleBtn.textContent = "☀ Light";
}

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    toggleBtn.textContent = "☀ Light";
    localStorage.setItem("theme", "dark");
  } else {
    toggleBtn.textContent = "🌙 Dark";
    localStorage.setItem("theme", "light");
  }
});