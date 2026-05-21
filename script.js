// --- CLOCK WIDGET ---
function updateTime() {
    const now = new Date();
    
    // Format Time
    let hours = now.getHours();
    let minutes = now.getMinutes();
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('time').textContent = `${hours}:${minutes}`;

    // Format Date
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);
}

setInterval(updateTime, 1000);
updateTime(); // Run immediately on load

// --- TO-DO WIDGET ---
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

todoInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter' && todoInput.value.trim() !== '') {
        // Create new list item
        const li = document.createElement('li');
        li.textContent = todoInput.value;
        
        // Add click-to-delete functionality
        li.addEventListener('click', function() {
            this.remove();
        });

        todoList.appendChild(li);
        todoInput.value = ''; // Clear input
    }
});