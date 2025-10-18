document.addEventListener('DOMContentLoaded', () => {
    
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    
    addTaskBtn.addEventListener('click', addTask);

    
    taskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    
    taskList.addEventListener('click', (event) => {
        const clickedElement = event.target;

        
        if (clickedElement.classList.contains('delete-btn')) {
            const taskItem = clickedElement.parentElement;
            taskList.removeChild(taskItem);
        }
        
        
        if (clickedElement.classList.contains('task-text')) {
            const taskItem = clickedElement.parentElement;
            taskItem.classList.toggle('completed');
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();

       
        if (taskText === '') {
            alert('Please enter a task.');
            return;
        }

       
        const li = document.createElement('li');

        
        const taskSpan = document.createElement('span');
        taskSpan.className = 'task-text';
        taskSpan.textContent = taskText;

        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Remove';

        
        li.appendChild(taskSpan);
        li.appendChild(deleteBtn);

        
        taskList.appendChild(li);

        
        taskInput.value = '';
    }
});