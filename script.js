// Генерация моковых данных для демонстрации (27 заданий по 60 задач в каждом)
const generateMockTasks = (taskNum) => {
    const tasks = [];
    const levels = ['easy', 'medium', 'hard'];
    for (let i = 1; i <= 60; i++) {
        const level = levels[Math.floor((i-1) / 20)]; // 20 задач на уровень
        tasks.push({
            id: i,
            taskNum: taskNum,
            level: level,
            text: `Условие задачи №${i} для задания ${taskNum}. В файле содержится последовательность целых чисел...`,
            code: taskNum === 17 || taskNum === 24 ? "with open('17.txt') as f:\n    data = [int(x) for x in f]" : null,
            answer: "42"
        });
    }
    return tasks;
};

document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar-tasks');
    const container = document.getElementById('tasks-container');
    const title = document.getElementById('current-task-title');
    let currentTasks = [];

    // Создаем кнопки заданий 1-27
    for (let i = 1; i <= 27; i++) {
        const btn = document.createElement('div');
        btn.className = 'task-badge';
        btn.innerText = i;
        btn.onclick = () => loadTaskGroup(i);
        sidebar.appendChild(btn);
    }

    function loadTaskGroup(num) {
        document.querySelectorAll('.task-badge').forEach(b => b.classList.remove('active'));
        event.target.classList.add('active');
        
        title.innerText = `Задание №${num}`;
        currentTasks = generateMockTasks(num); // В реальном приложении тут будет Fetch к API
        renderTasks('all');
    }

    function renderTasks(filter) {
        container.innerHTML = '';
        const filtered = filter === 'all' ? currentTasks : currentTasks.filter(t => t.level === filter);

        filtered.forEach(task => {
            const card = document.createElement('div');
            card.className = 'task-card';
            card.innerHTML = `
                <div class="task-head">
                    <span>Задача №${task.taskNum}-${task.id}</span>
                    <span class="level-label level-${task.level}">${task.level}</span>
                </div>
                <p>${task.text}</p>
                ${task.code ? `<div class="task-code">${task.code}</div>` : ''}
                <div style="margin-top: 15px;">
                    <input type="text" placeholder="Ваш ответ">
                    <button class="solve-btn">Проверить</button>
                </div>
            `;
            container.appendChild(card);
        });
    }

    // Логика фильтров сложности
    document.querySelectorAll('.diff-btn').forEach(btn => {
        btn.onclick = (e) => {
            document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderTasks(e.target.dataset.level);
        };
    });
});
