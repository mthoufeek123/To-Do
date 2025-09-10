function addbtn() {
  let task = taskinput.value.trim();
  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  // create li
  let li = document.createElement("li");
  li.className = "flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2";

  li.innerHTML = `
    <!-- Tick -->
    <button class="toggle w-6 h-6 border border-slate-400 rounded flex items-center justify-center">
      <img class="tick-img hidden w-full h-full" src="https://static.vecteezy.com/system/resources/previews/009/663/446/original/tick-icon-transparent-free-png.png" alt="Tick">
    </button>
    <!-- Text -->
    <span class="title grow text-base">${task}</span>
    <!-- Actions -->
    <button onclick="edittask(this)" class="edit px-2" title="Rename">✏️</button>
    <button onclick="deletetask(this)" class="delete px-2" title="Delete">🗑</button>
  `;

  // toggle tick image + strike text
  const toggleBtn = li.querySelector(".toggle");
  const tickImg = li.querySelector(".tick-img");
  const title = li.querySelector(".title");

  toggleBtn.addEventListener("click", () => {
    tickImg.classList.toggle("hidden");
    title.classList.toggle("line-through");
    title.classList.toggle("text-slate-500");
  });

  taskList.appendChild(li);
  taskinput.value = "";
}

// 🗑 delete function
function deletetask(button) {
  let li = button.parentNode;
  li.remove();
}

// ✏️ edit function
function edittask(button) {
  let li = button.parentNode;
  let titleEl = li.querySelector(".title");
  let currentText = titleEl.textContent;
  let newText = prompt("Enter Task", currentText);
  if (newText !== null && newText.trim() !== "") {
    titleEl.textContent = newText.trim();
  }
}
