let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'All';

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const categorySelect = document.getElementById('category-select');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-btn');

taskForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const text = taskInput.value.trim();
  const category = categorySelect.value;

  if (text !== '') {
    const task = {
      id: Date.now(),
      text,
      category,
      completed: false
    };
    tasks.push(task);
    saveTasks();
    renderTasks();
    taskInput.value = '';
  }
});

taskList.addEventListener('click', function (e) {
  if (e.target.classList.contains('delete-btn')) {
    const id = Number(e.target.dataset.id);
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
  }

  if (e.target.classList.contains('toggle-btn')) {
    const id = Number(e.target.dataset.id);
    tasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    renderTasks();
  }
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.category;
    renderTasks();
  });
});

function renderTasks() {
  taskList.innerHTML = '';

  const filteredTasks =
    currentFilter === 'All'
      ? tasks
      : tasks.filter(task => task.category === currentFilter);

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <span>
        ${task.text} <span class="task-category">[${task.category}]</span>
      </span>
      <div>
        <button class="toggle-btn" data-id="${task.id}">${task.completed ? 'Undo' : 'Done'}</button>
        <button class="delete-btn" data-id="${task.id}">Delete</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

renderTasks();
