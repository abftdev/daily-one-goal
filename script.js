let coins = localStorage.getItem('myCoins') ? parseInt(localStorage.getItem('myCoins')) : 0;

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('coinCount').textContent = coins.toString().padStart(3, '0');
});

function addTask() {
    const input = document.getElementById('taskInput');
    const list = document.getElementById('taskList');

    
    if (input.value.trim() === "") {
        alert("type your goal!");
        return;
    }

    const div = document.createElement('div');
    div.className = 'task-card';
    div.innerHTML = `
        <span>${input.value.toLowerCase()}</span>
        <button class= "complete-btn" onclick="finishTask(this)">done</button>
    `;

    list.prepend(div);
    input.value = "";
}

window.finishTask = function(btn) {

    coins += 1;
    
    localStorage.setItem('myCoins', coins);
    
    document.getElementById('coinCount').textContent = coins.toString().padStart(3, '0');

    btn.parentElement.remove();
};