// ===== VARIABLES GLOBALES =====
let tasks = [];
let currentFilter = 'all';

// Elementos del DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompleted');
const tasksRemainingSpan = document.getElementById('tasksRemaining');
const countAll = document.getElementById('countAll');
const countActive = document.getElementById('countActive');
const countCompleted = document.getElementById('countCompleted');

// ===== CARGAR TAREAS AL INICIAR =====
window.addEventListener('DOMContentLoaded', () => {
    loadTasksFromStorage();
    renderTasks();
    updateCounts();
});

// ===== AGREGAR TAREA =====
addBtn.addEventListener('click', addTask);

// Permitir agregar con Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        // Animación de shake si está vacío
        taskInput.style.animation = 'shake 0.3s';
        setTimeout(() => {
            taskInput.style.animation = '';
        }, 300);
        return;
    }

    // Crear objeto de tarea
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };

    // Agregar a array
    tasks.unshift(task); // unshift para agregar al inicio
    
    // Limpiar input
    taskInput.value = '';
    
    // Guardar y renderizar
    saveTasksToStorage();
    renderTasks();
    updateCounts();
    
    // Feedback visual
    showNotification('Tarea agregada ✓', 'success');
}

// ===== RENDERIZAR TAREAS =====
function renderTasks() {
    // Limpiar lista
    taskList.innerHTML = '';
    
    // Filtrar tareas según filtro actual
    const filteredTasks = filterTasks();
    
    // Si no hay tareas, mostrar empty state
    if (filteredTasks.length === 0) {
        emptyState.classList.add('show');
        return;
    } else {
        emptyState.classList.remove('show');
    }
    
    // Crear elementos de tarea
    filteredTasks.forEach(task => {
        const taskItem = createTaskElement(task);
        taskList.appendChild(taskItem);
    });
}

// ===== CREAR ELEMENTO DE TAREA =====
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;
    
    if (task.completed) {
        li.classList.add('completed');
    }
    
    li.innerHTML = `
        <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="toggleTask(${task.id})">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        </div>
        <span class="task-text">${escapeHtml(task.text)}</span>
        <button class="delete-btn" onclick="deleteTask(${task.id})">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
            </svg>
        </button>
    `;
    
    return li;
}

// ===== TOGGLE TAREA (COMPLETAR/DESCOMPLETAR) =====
function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasksToStorage();
        renderTasks();
        updateCounts();
    }
}

// ===== ELIMINAR TAREA =====
function deleteTask(id) {
    // Animación antes de eliminar
    const taskElement = document.querySelector(`[data-id="${id}"]`);
    if (taskElement) {
        taskElement.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            tasks = tasks.filter(t => t.id !== id);
            saveTasksToStorage();
            renderTasks();
            updateCounts();
            showNotification('Tarea eliminada', 'danger');
        }, 300);
    }
}

// ===== FILTROS =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Actualizar botón activo
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Actualizar filtro
        currentFilter = btn.dataset.filter;
        
        // Renderizar
        renderTasks();
    });
});

function filterTasks() {
    switch (currentFilter) {
        case 'active':
            return tasks.filter(t => !t.completed);
        case 'completed':
            return tasks.filter(t => t.completed);
        default:
            return tasks;
    }
}

// ===== LIMPIAR COMPLETADAS =====
clearCompletedBtn.addEventListener('click', () => {
    const completedCount = tasks.filter(t => t.completed).length;
    
    if (completedCount === 0) return;
    
    if (confirm(`¿Eliminar ${completedCount} tarea(s) completada(s)?`)) {
        tasks = tasks.filter(t => !t.completed);
        saveTasksToStorage();
        renderTasks();
        updateCounts();
        showNotification(`${completedCount} tarea(s) eliminada(s)`, 'danger');
    }
});

// ===== ACTUALIZAR CONTADORES =====
function updateCounts() {
    const total = tasks.length;
    const active = tasks.filter(t => !t.completed).length;
    const completed = tasks.filter(t => t.completed).length;
    
    countAll.textContent = total;
    countActive.textContent = active;
    countCompleted.textContent = completed;
    tasksRemainingSpan.textContent = active;
    
    // Deshabilitar botón si no hay completadas
    clearCompletedBtn.disabled = completed === 0;
}

// ===== LOCALSTORAGE =====
function saveTasksToStorage() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

function loadTasksFromStorage() {
    const stored = localStorage.getItem('todoTasks');
    if (stored) {
        tasks = JSON.parse(stored);
    }
}

// ===== UTILIDADES =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// ===== ANIMACIONES CSS DINÁMICAS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(-100%);
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== ATAJOS DE TECLADO =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K para focus en input
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        taskInput.focus();
    }
    
    // Escape para limpiar input
    if (e.key === 'Escape' && document.activeElement === taskInput) {
        taskInput.value = '';
        taskInput.blur();
    }
});

// ===== AUTO-FOCUS EN INPUT =====
taskInput.focus();

// ===== LOG DE INICIO =====
console.log('%c💜 To-Do List Morado 💜', 'color: #a78bfa; font-size: 20px; font-weight: bold;');
console.log('%cDesarrollado por Dai Pedrique', 'color: #c4b5fd; font-size: 14px;');
console.log('%c✨ Características:', 'color: #7c3aed; font-size: 12px; font-weight: bold;');
console.log('• Agregar, completar y eliminar tareas');
console.log('• Filtrar por estado (todas, activas, completadas)');
console.log('• Contador de tareas pendientes');
console.log('• Datos guardados en localStorage');
console.log('• Atajos de teclado:');
console.log('  - Enter: Agregar tarea');
console.log('  - Ctrl/Cmd + K: Focus en input');
console.log('  - Escape: Limpiar input');
console.log('');
console.log(`📊 Tareas cargadas: ${tasks.length}`);
