// Get references
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const errorMessage = document.getElementById("errorMessage"); // ✅ new

function updateEmptyMessage() {
  emptyMessage.style.display = taskList.children.length === 0 ? "block" : "none";
}

// ✅ Show error
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.style.display = "block";
}

// ✅ Hide error
function hideError() {
  errorMessage.style.display = "none";
}

// ✅ Clear all tasks
function clearAllTasks() {
  taskList.innerHTML = "";
  updateEmptyMessage();
  hideError();
}

// ✅ Add task
addBtn.addEventListener("click", function () {
  const task = input.value.trim();

  if (task === "") {
    showError("Task cannot be empty.");
    return;
  }

  // Add the task
  const taskElement = document.createElement("div");
  taskElement.className = "task";
  taskElement.textContent = task;
  taskList.appendChild(taskElement);

  // Cleanup
  input.value = "";
  hideError();
  updateEmptyMessage();
});

// Clear button
clearBtn.addEventListener("click", clearAllTasks);

