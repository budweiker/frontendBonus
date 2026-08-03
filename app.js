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

        let editIcon = document.createElement('i');
        editIcon.classList.add('bi','bi-pencil-fill','icono-editar');
        editIcon.addEventListener('click', editTask);

        icons.append(complete, editIcon, deleteIcon);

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

function editTask(e){
    let task = e.target.parentNode.parentNode; // Obtener el elemento padre de los iconos (la tarea)
    let texto = task.querySelector('p'); // Obtener el elemento <p> que contiene el texto de la tarea
    let nuevoTexto = prompt('Editar tarea:', texto.innerText); // Mostrar un prompt para editar la tarea

    if (nuevoTexto !== null && nuevoTexto.trim() !== '') {
        texto.innerText = nuevoTexto; // Actualizar el texto de la tarea si se ingresó un valor válido
    }
}

boton.addEventListener('click', addTask);

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});