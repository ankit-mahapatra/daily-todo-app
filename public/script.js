const API = '/api/todos';
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || 'null');

// Guard: redirect to login if not authenticated
if (!token || !user) {
  window.location.href = 'login.html';
}

document.getElementById('welcomeMsg').textContent = `Welcome, ${user.name} (${user.role})`;

const form = document.getElementById('todoForm');
const todoList = document.getElementById('todoList');
const filterTime = document.getElementById('filterTime');
const filterCategory = document.getElementById('filterCategory');
const resetBtn = document.getElementById('resetBtn');
const logoutBtn = document.getElementById('logoutBtn');

function authHeaders() {
  return { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` };
}

async function fetchTodos() {
  const params = new URLSearchParams();
  if (filterTime.value) params.append('timeOfDay', filterTime.value);
  if (filterCategory.value) params.append('category', filterCategory.value);

  const res = await fetch(`${API}?${params.toString()}`, { headers: authHeaders() });

  if (res.status === 401) return logout();

  const data = await res.json();
  renderTodos(data.data);
}

function renderTodos(todos) {
  todoList.innerHTML = '';
  if (todos.length === 0) {
    todoList.innerHTML = '<p style="text-align:center;color:#999;">No tasks found 🎉</p>';
    return;
  }

  todos.forEach(todo => {
    const div = document.createElement('div');
    div.className = `todo-item priority-${todo.priority} ${todo.completed ? 'completed' : ''}`;
    div.innerHTML = `
      <div class="todo-info">
        <div class="todo-title">${todo.title}</div>
        <div class="todo-meta">${todo.category} • ${todo.timeOfDay} • ${todo.priority} priority</div>
      </div>
      <div class="todo-actions">
        <button class="done-btn" onclick="toggleComplete('${todo._id}', ${!todo.completed})">
          ${todo.completed ? 'Undo' : 'Done'}
        </button>
        <button class="del-btn" onclick="deleteTodo('${todo._id}')">Delete</button>
      </div>
    `;
    todoList.appendChild(div);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const category = document.getElementById('category').value;
  const timeOfDay = document.getElementById('timeOfDay').value;
  const priority = document.getElementById('priority').value;

  await fetch(API, { method: 'POST', headers: authHeaders(), body: JSON.stringify({ title, category, timeOfDay, priority }) });
  form.reset();
  fetchTodos();
});

async function toggleComplete(id, completed) {
  await fetch(`${API}/${id}`, { method: 'PATCH', headers: authHeaders(), body: JSON.stringify({ completed }) });
  fetchTodos();
}

async function deleteTodo(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE', headers: authHeaders() });
  fetchTodos();
}

resetBtn.addEventListener('click', async () => {
  await fetch(`${API}/reset`, { method: 'POST', headers: authHeaders() });
  fetchTodos();
});

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

logoutBtn.addEventListener('click', logout);
filterTime.addEventListener('change', fetchTodos);
filterCategory.addEventListener('change', fetchTodos);

fetchTodos();