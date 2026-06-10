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
fetch("../repomap/repomap.json").then(function(response){
    return response.json();
}).catch(function(e){

});

