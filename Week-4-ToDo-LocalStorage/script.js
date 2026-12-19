const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const stats = document.getElementById("stats");

// Funny messages
const funnyMsgs = [
  "Yay! 🎉 You did it!",
  "Oops! Don't rest too long 😎",
  "Task gone… like magic! 🪄",
  "Boom! 💥 Task removed",
  "Congratulations! 🍕 Reward yourself!"
];

// Load tasks
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task with Enter key
taskInput.addEventListener("keypress", function(e){
  if(e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return alert("Enter a task!");

  const task = { text: taskText, completed: false };
  saveTask(task);
  createTask(task);

  taskInput.value = "";
  updateStats();
}

function createTask(task) {
  const li = document.createElement("li");
  if(task.completed) li.classList.add("completed");

  li.innerHTML = `
    <span>${task.text}</span>
    <button onclick="deleteTask(this)">X</button>
  `;

  // Mark complete with funny alert
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
    if(li.classList.contains("completed")) {
      let msg = funnyMsgs[Math.floor(Math.random() * funnyMsgs.length)];
      alert(msg);
    }
    updateStorage();
    updateStats();
  });

  taskList.appendChild(li);
}

function deleteTask(btn) {
  const taskName = btn.parentElement.firstChild.textContent;
  if(confirm(`Are you really done with "${taskName}"? 😏`)) {
    btn.parentElement.remove();
    updateStorage();
    updateStats();
    let msg = funnyMsgs[Math.floor(Math.random() * funnyMsgs.length)];
    alert(msg);
  }
}

// Save task
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTask(task));
  updateStats();
}

// Update storage
function updateStorage() {
  let tasks = [];
  document.querySelectorAll("li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Search tasks
function filterTasks() {
  let search = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll("li").forEach(li => {
    li.style.display = li.innerText.toLowerCase().includes(search) ? "" : "none";
  });
}

// Stats
function updateStats() {
  let tasks = document.querySelectorAll("li");
  let completed = document.querySelectorAll(".completed");
  stats.innerText = `${tasks.length} Tasks | ${completed.length} Completed`;
}

// Theme toggle
function toggleTheme() {
  document.body.classList.toggle("light-mode");
}