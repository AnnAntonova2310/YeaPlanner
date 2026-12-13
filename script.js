let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskForm = document.querySelector('.task-form');
const taskInputTextError = document.querySelector('.task-form__text--error');
const tasksList = document.querySelector('.tasks-list__item');
const inputForm = document.getElementById('taskFormInput');
const emptyTasksList = document.querySelector('.tasks-list__empty');
const counter = document.querySelector('.counter-task');
const filterButtonsContainer = document.querySelector('.filter-buttons-container');

let currentFilter = 'all';

function addTask(event) {
  const value = inputForm.value.trim();

  event.preventDefault();

  if (value === '') {
    inputForm.classList.add('task-form__input--error');
    taskInputTextError.textContent = 'Вы не ввели текст';

    return;
  }

  const task = {
    id: crypto.randomUUID(),
    value,
    done: false,
  };

  tasks.push(task);

  inputForm.value = '';

  updateTasks();
}

function createTaskElement(task) {
  // create parent for new task
  const newTaskParent = document.createElement('li');
  newTaskParent.classList.add('task-parent');
  newTaskParent.dataset.id = task.id;
  tasksList.appendChild(newTaskParent);

  // create checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.classList.add('task-checkbox');
  checkbox.checked = task.done;
  checkbox.setAttribute('aria-label', 'Отметить задачу выполненной');

  newTaskParent.appendChild(checkbox);

  // create new task
  const newTask = document.createElement('span');
  newTask.textContent = task.value;
  newTask.classList.add('task');
  newTaskParent.appendChild(newTask);

  // create delete button
  const buttonDelete = document.createElement('button');
  buttonDelete.classList.add('button-delete');
  buttonDelete.type = 'button';
  buttonDelete.setAttribute('aria-label', 'Удалить задачу');

  newTaskParent.appendChild(buttonDelete);
}

function removeTask(id) {
  tasks = tasks.filter((el) => el.id !== id);

  updateTasks();
}

function updateTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));

  renderTasks();
  updateEmptyState();
  updateCounter();
}

function updateEmptyState() {
  emptyTasksList.classList.toggle('hidden-clipboard', tasks.length > 0);
}

function updateCounter() {
  counter.textContent = tasks.length;
}

function getFilteredTasks() {
  if (currentFilter === 'active') {
    return tasks.filter((el) => !el.done);
  }

  if (currentFilter === 'completed') {
    return tasks.filter((el) => el.done);
  }

  return tasks;
}

function renderTasks() {
  tasksList.innerHTML = '';

  const filteredTasks = getFilteredTasks();

  filteredTasks.forEach((task) => {
    createTaskElement(task);
  });
}

taskForm.addEventListener('submit', addTask);

inputForm.addEventListener('input', function () {
  const value = inputForm.value.trim();

  if (value !== '') {
    inputForm.classList.remove('task-form__input--error');
    taskInputTextError.textContent = '';
  }
});

tasksList.addEventListener('click', function (event) {
  if (event.target.classList.contains('button-delete')) {
    const task = event.target.closest('.task-parent');
    const id = task.dataset.id;

    removeTask(id);
  }
});

tasksList.addEventListener('change', function (event) {
  if (event.target.classList.contains('task-checkbox')) {
    const taskElement = event.target.closest('.task-parent');
    const id = taskElement.dataset.id;

    const task = tasks.find((el) => el.id === id);

    if (task) {
      task.done = event.target.checked;

      updateTasks();
    }
  }
});

filterButtonsContainer.addEventListener('click', function (event) {
  if (event.target.classList.contains('filter-task-button')) {
    currentFilter = event.target.dataset.filter;

    renderTasks();
  }
});

renderTasks();
updateEmptyState();
updateCounter();
