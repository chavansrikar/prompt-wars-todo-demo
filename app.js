const form = document.querySelector('#add-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#list');
const counter = document.querySelector('#counter');

let tasks = [];
try { tasks = JSON.parse(localStorage.getItem('tasks') || '[]'); } catch (e) { tasks = []; }

function save() { localStorage.setItem('tasks', JSON.stringify(tasks)); }

function render() {
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = task.done;
    box.addEventListener('change', () => {
      tasks[index].done = box.checked;
      save();
      render();
    });

    const text = document.createElement('span');
    text.textContent = task.text;

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.addEventListener('click', () => {
      tasks.splice(index, 1);
      save();
      render();
    });

    li.append(box, text, del);
    list.appendChild(li);
  });
  const pending = tasks.filter(t => !t.done).length;
  counter.textContent = pending + (pending === 1 ? ' task pending' : ' tasks pending');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ text: value, done: false });
  input.value = '';
  save();
  render();
});

render();
