const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addBtn.onclick = addTask;
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTask();
});

function createIcon(svg) {
  const span = document.createElement("span");
  span.innerHTML = svg;
  return span;
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.className = "list-item";

  // Complete/Uncomplete toggle
  const completeIc = createIcon(`
    <svg class="complete-icon" viewBox="0 0 22 22"><circle cx="11" cy="11" r="10" fill="#eaf2ff"/><path d="M7 11l3 3l5-5" stroke="#2575fc" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none" /></svg>
  `);
  completeIc.className = "complete-icon";
  completeIc.onclick = () => { li.classList.toggle("completed"); };

  // Task content
  const taskContent = document.createElement("div");
  taskContent.className = "task-content";

  const taskText = document.createElement("span");
  taskText.textContent = text;
  taskText.className = "task-text";
  taskText.setAttribute("contenteditable", "true");
  taskText.setAttribute("spellcheck", "false");
  // Save changes with Enter/Blur
  taskText.addEventListener("keyup", e => { if (e.key === "Enter") taskText.blur(); });
  taskText.addEventListener("blur", () => {
    if (!taskText.textContent.trim()) {
      li.remove();
    }
  });

  taskContent.append(completeIc, taskText);

  // Actions group
  const actions = document.createElement("div");
  actions.className = "actions";
  // Edit
  const editBtn = document.createElement("button");
  editBtn.className = "action-btn";
  editBtn.title = "Edit";
  editBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18"><path d="M14.5 5.5l-2-2a1 1 0 0 0-1.41 0l-6.09 6.1A1 1 0 0 0 5 10.59v2.36a1 1 0 0 0 1 1h2.34a1 1 0 0 0 .71-.29l6.11-6.1a1 1 0 0 0 0-1.42z" fill="#68a3fe"/></svg>`;
  editBtn.onclick = () => { taskText.focus(); };
  // Delete
  const delBtn = document.createElement("button");
  delBtn.className = "action-btn";
  delBtn.title = "Hapus";
  delBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="8" fill="#fde1e1"/><path d="M6 6l6 6M12 6l-6 6" stroke="#ea5067" stroke-width="1.7" stroke-linecap="round"/></svg>`;
  delBtn.onclick = () => { li.remove(); };

  actions.append(editBtn, delBtn);
  li.append(taskContent, actions);

  taskList.append(li);
  taskInput.value = "";
  taskInput.focus();
}
