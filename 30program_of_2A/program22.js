const display = document.getElementById("input1");
const buttons = document.querySelectorAll("#calculatorbutten button");

// Button click support
buttons.forEach(btn => {
  btn.addEventListener("click", () => {

    const val = btn.dataset.value || btn.innerText;

    if (val === "C") {
      display.value = "";
      return;
    }

    if (val === "=") {
      calculate();
      return;
    }

    display.value += val;
  });
});

// Keyboard support (type 2+2 and press Enter)
display.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    calculate();
  }
});

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}


function updateClock() {
  let dt = new Date();

  function addZero(num) {
    return num < 10 ? "0" + num : num;
  }

  document.getElementById("cdiv1").innerHTML = addZero(dt.getHours());
  document.getElementById("cdiv2").innerHTML = addZero(dt.getMinutes());
  document.getElementById("cdiv3").innerHTML = addZero(dt.getSeconds());
}

// Update every second
setInterval(updateClock, 1000);
updateClock();

let count = 0;
let interval = null;

const counterDisplay = document.getElementById("counter");

// Start
document.getElementById("start").addEventListener("click", () => {
    if (!interval) {
        interval = setInterval(() => {
            count++;
            counterDisplay.innerText = count;
        }, 100);
    }
});

// Stop
document.getElementById("stop").addEventListener("click", () => {
    clearInterval(interval);
    interval = null;
});

// Reset
document.getElementById("reset").addEventListener("click", () => {
    count = 0;
    counterDisplay.innerText = count;
    clearInterval(interval);
    interval = null;
});
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

document.getElementById("addBtn").addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

document.querySelector(".filters").addEventListener("click", e => {
  if (e.target.dataset.filter) {
    filter = e.target.dataset.filter;
    document.querySelectorAll(".filters button")
      .forEach(btn => btn.classList.remove("active"));
    e.target.classList.add("active");
    renderTasks();
  }
});

document.getElementById("clearCompleted").addEventListener("click", () => {
  tasks = tasks.filter(task => !task.completed);
  saveAndRender();
});

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  taskInput.value = "";
  saveAndRender();
}

function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks;
  if (filter === "completed") {
    filteredTasks = tasks.filter(t => t.completed);
  } else if (filter === "pending") {
    filteredTasks = tasks.filter(t => !t.completed);
  }

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="actions">
        <button onclick="toggleTask(${task.id})">✔</button>
        <button onclick="editTask(${task.id})">✏</button>
        <button onclick="deleteTask(${task.id})">🗑</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  task.completed = !task.completed;
  saveAndRender();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveAndRender();
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  const newText = prompt("Edit task", task.text);
  if (newText && newText.trim()) {
    task.text = newText.trim();
    saveAndRender();
  }
}

function saveAndRender() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();





