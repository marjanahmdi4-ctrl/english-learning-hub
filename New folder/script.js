// 1. Array to store all tasks
let tasks = [];

const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const progress = document.getElementById('progress');
const numbers = document.getElementById('numbers');

// 2. Add a new task using .push()
form.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevents page reload
  const text = taskInput.value.trim();

  if (text !== '') {
    tasks.push({ text: text, completed: false });
    taskInput.value = '';
    renderTasks();
  }
});

// 3. Display tasks from the array on the screen
function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleComplete(${index})">
        <span class="${task.completed ? 'completed-text' : ''}">${task.text}</span>
      </div>
      <div class="task-buttons">
        <button class="edit-btn" onclick="editTask(${index})"><i class="fa-solid fa-pen"></i></button>
        <button class="delete-btn" onclick="deleteTask(${index})"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateProgress();
}

// 4. Toggle task completion
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

// 5. Edit a task
function editTask(index) {
  taskInput.value = tasks[index].text;
  deleteTask(index); // Removes old version so you can re-save edited text
  taskInput.focus();
}

// 6. Delete a task using .splice()
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

// 7. Update the progress bar and counter
function updateProgress() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;

  numbers.textContent = `${completedTasks} / ${totalTasks}`;
  
  const percentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
  progress.style.width = `${percentage}%`;
}
