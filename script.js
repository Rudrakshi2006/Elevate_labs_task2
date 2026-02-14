document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const dateDisplay = document.getElementById('date-display');

    // Date display
    const date = new Date();
    dateDisplay.innerHTML = date.toDateString();

    function createTask() {
        const val = input.value.trim();
        if (val === "") return;

        const li = document.createElement('li');
        li.innerHTML = `
            <span>${val}</span>
            <button class="delete-btn">Remove</button>
        `;

        // Toggle Complete
        li.addEventListener('click', (e) => {
            if (e.target.tagName !== 'BUTTON') {
                li.classList.toggle('completed');
            }
        });

        // Remove Task
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.style.opacity = '0';
            setTimeout(() => li.remove(), 200);
        });

        todoList.appendChild(li);
        input.value = "";
    }

    addBtn.addEventListener('click', createTask);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') createTask();
    });
});