let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

const taskForm = document.querySelector('.task-form');
const taskInputTextError = document.querySelector('.task-form__text--error');
const tasksList = document.querySelector('.tasks-list__item');
const buttonForm = document.getElementById('taskFormButton');
const inputForm = document.getElementById('taskFormInput');
const emptyTasksList = document.querySelector('.tasks-list__empty');
const counter = document.querySelector('.counter-task');

function addTask(event) {
  const value = inputForm.value.trim();
  const task = {
    id: crypto.randomUUID(),
    value,
    done: false,
  };

  event.preventDefault();

  //валидация
  if (value === '') {
    inputForm.classList.add('task-form__input--error');
    taskInputTextError.textContent = 'Вы не ввели текст';

    return;
  }

  tasks.push(task);
  updateEmptyState();

  inputForm.value = '';

  createTaskElement(task);
  updateCounter();

  localStorage.setItem('tasks', JSON.stringify(tasks));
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

  localStorage.setItem('tasks', JSON.stringify(tasks));

  updateEmptyState();
  updateCounter();
}

function updateEmptyState() {
  emptyTasksList.classList.toggle('hidden-clipboard', tasks.length > 0);
}

function updateCounter() {
  counter.textContent = tasks.length;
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

    task.remove();
  }
});

tasks.forEach((task) => {
  createTaskElement(task);
});

emptyTasksList.classList.toggle('hidden-clipboard', tasks.length > 0);
