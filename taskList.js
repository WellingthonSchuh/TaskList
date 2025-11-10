const inputNewTask = document.querySelector('.input-new-task');
const btnAddTask = document.querySelector('.btn-add-task');
const tasks = document.querySelector('.tasks');

function createLi(){
    const li = document.createElement('li');
    return li;
}

function createTask(inputText){
    const li = createLi();
    li.innerHTML = inputText;
    tasks.appendChild(li);
    clearInput();
    btnClear(li);
    saveTasks();
}

btnAddTask.addEventListener('click', function(e){
    if (!inputNewTask.value) return;
    createTask(inputNewTask.value);
});

inputNewTask.addEventListener('keypress', function(e){
    console.log(e)
    if (e.keyCode === 13) {
        if (!inputNewTask.value) return;
        createTask(inputNewTask.value);
    }
});

function clearInput(){
    inputNewTask.value='';
    inputNewTask.focus();
}

function btnClear(li){
    li.innerText += '   ';
    const btnClear = document.createElement('button');
    btnClear.innerText = 'Apagar';
    btnClear.setAttribute('class', 'clear');
    li.appendChild(btnClear);
}

document.addEventListener('click', function(e){
    const el = e.target;
    if (el.classList.contains('clear')) {
        el.parentElement.remove();
        saveTasks();
    }
});

function saveTasks() {
    const liTasks = tasks.querySelectorAll('li');
    const taskList = [];

    for (let task of liTasks) {
        let taskText = task.innerText;
        taskText = taskText.replace('Apagar', '').trim();
        taskList.push(taskText);
    }

    const tasksJSON = JSON.stringify(taskList);
    localStorage.setItem('tasks', tasksJSON);
}

function addSavedTasks(){
    const tasks = localStorage.getItem('tasks');
    const taskList = JSON.parse(tasks);

    for (let task of taskList){
        createTask(task);
    }
}

addSavedTasks();
