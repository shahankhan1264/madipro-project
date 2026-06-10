
    // 1️⃣ Alert
    function showAlert() {
      alert("Hello Shahan 👋 JavaScript is working!");
    }

    // 2️⃣ Toggle image visibility
    function toggleImage() {
      let img = document.getElementById("myImg");

      if (img.style.display === "none") {
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    }

    // 3️⃣ Random background color
    function changeBg() {
      let colors = ["red", "blue", "green", "purple", "orange", "pink", "black"];
      let randomIndex = Math.floor(Math.random() * colors.length);
      document.body.style.backgroundColor = colors[randomIndex];
    }