const input = document.getElementById('item-input');
const boton = document.querySelector('button');
const listaDeTarea = document.getElementById('checklistContainer');

function addTask(){
    if (input.value) {
        // crear tarea
        let newTask = document.createElement('div');
        newTask.classList.add('task');

        //Texto ingresado por el usuario
        let texto = document.createElement('p');
        texto.innerText = input.value;
        newTask.appendChild(texto);
        

        //Crear y agregar contenedor de iconos
        let icons = document.createElement('div');
        icons.classList.add('icons');
        newTask.appendChild(icons);

        //Iconos
        let complete = document.createElement('i');
        complete.classList.add('bi','bi-check-circle-fill','icono-completar');
        complete.addEventListener('click', completeTask);

        let deleteIcon = document.createElement('i');
        deleteIcon.classList.add('bi','bi-trash3-fill','icono-eliminar');
        deleteIcon.addEventListener('click', deleteTask);

        icons.append(complete, deleteIcon);

        //Agregar tarea a la lista
        listaDeTarea.appendChild(newTask);
        input.value = ''; // Limpiar el valor del input después de agregar la tarea
    } else {
        alert('Por favor ingrese una tarea');
    }
}

function completeTask(e){
    let task = e.target.parentNode.parentNode; // Obtener el elemento padre de los iconos (la tarea)
    task.classList.toggle('completed');
}

function deleteTask(e){
    let task = e.target.parentNode.parentNode; // Obtener el elemento padre de los iconos (la tarea)
    task.remove();
}

boton.addEventListener('click', addTask);