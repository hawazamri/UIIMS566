// --- FUNGSI GLOBAL ---
function saveTask(title, desc = "") {
    let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
    tasks.push({ title, desc, date: new Date().toLocaleDateString(), status: 'pending' });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

function saveEvent(key, event) {
    localStorage.setItem(key, event);
}

function toggleTaskStatus(index) {
    let tasks = JSON.parse(localStorage.getItem('myTasks'));
    if (!tasks) return;
    tasks[index].status = tasks[index].status === 'completed' ? 'pending' : 'completed';
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    location.reload(); 
}

function deleteTask(index) {
    if (confirm("Padam tugasan ini?")) {
        let tasks = JSON.parse(localStorage.getItem('myTasks'));
        if (!tasks) return;
        tasks.splice(index, 1);
        localStorage.setItem('myTasks', JSON.stringify(tasks));
        location.reload();
    }
}

// BUTTON FOR + ADD TASK HTML
function openAddTaskPrompt() {
    const title = prompt("ENTER ASSIGNMENT TASK:");
    if (title && title.trim() !== "") {
        saveTask(title);
        location.reload();
    }
}


document.addEventListener('DOMContentLoaded', () => {
    const tasks = JSON.parse(localStorage.getItem('myTasks')) || [];

    // 1. DASHBOARD
    if (window.location.pathname.includes('dashboard.html')) {
        const completedCount = tasks.filter(t => t.status === 'completed').length;
        const pendingCount = tasks.length - completedCount;
        
        if(document.getElementById('total-tasks-count')) document.getElementById('total-tasks-count').innerText = tasks.length;
        if(document.getElementById('completed-count')) document.getElementById('completed-count').innerText = completedCount;
        if(document.getElementById('pending-count')) document.getElementById('pending-count').innerText = pendingCount;

        const recentList = document.querySelector('.task-list');
        if (recentList) {
            recentList.innerHTML = tasks.slice(-4).reverse().map(t => `
                <div class="task-item">
                    <span>${t.title}</span>
                    <span class="status-badge ${t.status}">${t.status}</span>
                </div>`).join('');
        }
    }

    // 2. TASKS PAGE 
    if (window.location.pathname.includes('tasks.html')) {
        const taskList = document.querySelector('.task-list');
        if (taskList) {
            taskList.innerHTML = tasks.map((t, index) => `
                <div class="task-item">
                    <div class="task-left">
                        <input type="checkbox" class="task-checkbox" ${t.status === 'completed' ? 'checked' : ''} onchange="toggleTaskStatus(${index})">
                        <div class="task-details">
                            <h4>${t.title}</h4>
                            <p>${t.date}</p>
                        </div>
                    </div>
                    <div class="task-right">
                        <span class="status-badge ${t.status}">${t.status}</span>
                        <i class="fa-solid fa-trash menu-dots" onclick="deleteTask(${index})"></i>
                    </div>
                </div>`).join('');
        }
    }

    // 3. SCHEDULE PAGE
    if (window.location.pathname.includes('schedule.html')) {
        const currentMonth = localStorage.getItem('selectedMonth') || '05';
        const currentSem = localStorage.getItem('selectedSemester') || 'sem1';

        document.querySelectorAll('.cal-cell[data-day]').forEach(cell => {
            const day = cell.getAttribute('data-day');
            const storageKey = `uniEvent_${currentSem}_${currentMonth}_${day}`;
            
            const saved = localStorage.getItem(storageKey);
            if (saved && !cell.querySelector('.cal-event')) {
                cell.insertAdjacentHTML('beforeend', `<div class="cal-event">${saved}</div>`);
            }

            cell.onclick = () => {
                const input = prompt("ENTER THE TIME AND SUBJECT:", saved || "");
                if (input !== null) {
                    input === "" ? localStorage.removeItem(storageKey) : saveEvent(storageKey, input);
                    location.reload();
                }
            };
        });
    }
});