// ===== Estado =====
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentPage = 1;
const tasksPerPage = 5;

// ===== Elementos =====
const taskList = document.getElementById('taskList');
const filterSelect = document.getElementById('filterSelect');

// ===== Data e Hora =====
function updateDateTime() {
    document.getElementById('datetime').textContent =
        new Date().toLocaleString('pt-BR');
}
setInterval(updateDateTime, 1000);
updateDateTime();

// ===== LocalStorage =====
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// ===== Adicionar tarefa =====
document.getElementById('addTaskBtn').addEventListener('click', () => {
    const text = document.getElementById('taskInput').value.trim();
    const priority = document.getElementById('prioritySelect').value;

    if (!text) return;

    tasks.push({
        text,
        priority,
        done: false
    });

    document.getElementById('taskInput').value = '';

    saveTasks();
    render();
});

// ===== Render =====
function render() {
    taskList.innerHTML = '';

    let filtered = [...tasks];
    const filter = filterSelect.value;

    if (filter === 'done') {
        filtered = filtered.filter(t => t.done);
    } else if (filter !== 'all') {
        filtered = filtered.filter(t => t.priority === filter);
    }

    const start = (currentPage - 1) * tasksPerPage;
    const paginated = filtered.slice(start, start + tasksPerPage);

    paginated.forEach((task, index) => {
        const li = document.createElement('li');

        li.className = `${task.priority} ${task.done ? 'done' : ''}`;

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <button onclick="toggleDone(${index})">✔</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    const totalPages = Math.ceil(filtered.length / tasksPerPage) || 1;

    document.getElementById('currentPage').textContent = currentPage;
    document.getElementById('totalPages').textContent = totalPages;
    document.getElementById('totalTasks').textContent = filtered.length;
}

// ===== Ações =====
function toggleDone(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
    render();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    render();
}

// ===== Paginação =====
document.getElementById('prevPageBtn').onclick = () => {
    if (currentPage > 1) {
        currentPage--;
        render();
    }
};

document.getElementById('nextPageBtn').onclick = () => {
    const totalPages = Math.ceil(tasks.length / tasksPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        render();
    }
};

// ===== Filtro =====
filterSelect.addEventListener('change', () => {
    currentPage = 1;
    render();
});

// ===== Dark Mode =====
document.getElementById('toggleTheme').onclick = () => {
    document.body.classList.toggle('dark');
};

// Inicialização
render();