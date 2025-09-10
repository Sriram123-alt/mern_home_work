const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTask"); // ✅ fixed ID
const clearBtn = document.getElementById("clearAll");
const list = document.getElementById("taskList");
const count = document.getElementById("taskCount");
const errorMessage = document.getElementById("errorMessage");

let tasks = [];

// ✅ Update task count
function updateTaskCount() {
  count.textContent = `You have ${tasks.length} task${tasks.length !== 1 ? 's' : ''}.`;
}

// ✅ Show error
function showError(msg) {
  errorMessage.textContent = msg;
  errorMessage.style.display = "block";
}

// ✅ Hide error
function hideError() {
  errorMessage.style.display = "none";
}

// ✅ Add task logic
function addTask() {
  const task = input.value.trim();

  if (task === "") {
    showError("Task cannot be empty.");
    return;
  }

  // ✅ Optional: Prevent duplicate task names (case-insensitive)
  if (tasks.some(t => t.toLowerCase() === task.toLowerCase())) {
    showError("Task already exists.");
    return;
  }

  tasks.push(task);
  input.value = "";
  input.focus();

  renderTasks();
  hideError();
}

// ✅ Clear all tasks
function clearAllTasks() {
  tasks = [];
  renderTasks(); // ✅ Update UI
  hideError();
}

// ✅ Render task list and update count
function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.innerText = task;
    list.appendChild(li);
  });

  updateTaskCount();
}

// ✅ Keyboard support: Enter = add task
document.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask(); // ✅ FIXED: used to call clearAllTasks()
  }
});

addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearAllTasks);
