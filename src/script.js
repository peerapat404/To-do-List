const listInt = document.querySelector('#listInt');
const addBtn = document.querySelector('#addBtn');
const displayList = document.querySelector('#toDoList');

addBtn.addEventListener('click', addList)
listInt.addEventListener('keyup', enterKey);

const toDoList = [];


function showList() {
    displayList.textContent = "";
    toDoList.forEach((el, index) => {
        displayList.innerHTML += `
            <li>${el}<button onclick="removeList(${index})">X</button></li>
        `;
    });
    
}

function addList(event){
    event.preventDefault();

    const input = listInt.value.trim();

    if (input === "") {
        if (event && event.code === 'Enter') return;
        alert("Type in your task");
    } else {
        const li = document.createElement('li');
        li.textContent = input;

        //pushing a string[input] inside array[toDoList]
        toDoList.push(input);
    }
    
    listInt.value = "";
    showList(toDoList);
}

function removeList(index) {
    toDoList.splice(index, 1);    
    showList();
}

function enterKey(e) {
    if (e.code === 'Enter') {
        addList(e);
    }
}

showList();

