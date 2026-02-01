// To-Do Section
// To-Do Section
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e){
    if(e.key === 'Enter'){
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();
    if (!taskText) return;

    createTaskCard(taskText);
    taskInput.value = "";
}

function createTaskCard(text) {
    // Create task card container
    const taskCard = document.createElement('div');
    taskCard.classList.add('task-card');

    // Task title
    const taskTitle = document.createElement('div');
    taskTitle.classList.add('task-title');
    taskTitle.textContent = text;

    // Buttons container
    const btnContainer = document.createElement('div');
    btnContainer.classList.add('task-buttons');

    // Add Subtask button
    const addBtn = document.createElement('button');
    addBtn.textContent = "Add";
    addBtn.classList.add('add-btn');
    addBtn.onclick = () => {
        const subTaskText = prompt("Enter subtask:");
        if(subTaskText) createTaskCard(subTaskText);
    };

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = "Edit";
    editBtn.classList.add('edit-btn');
    editBtn.onclick = () => {
        const newText = prompt("Edit task:", taskTitle.textContent);
        if(newText) taskTitle.textContent = newText;
    };

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add('delete-btn');
    deleteBtn.onclick = () => taskCard.remove();

    btnContainer.appendChild(addBtn);
    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);

    // Add title and buttons to card
    taskCard.appendChild(taskTitle);
    taskCard.appendChild(btnContainer);

    // Add card to task list
    taskList.appendChild(taskCard);
}

// Contact Section Feedback
const feedbackForm = document.getElementById('feedback-form');
const feedbackMsg = document.getElementById('feedback-msg');

feedbackForm.addEventListener('submit', function(e){
    e.preventDefault();
    feedbackMsg.textContent = "Feedback Sent Successfully!";
    feedbackForm.reset();
    setTimeout(() => feedbackMsg.textContent = "", 4000);
});
