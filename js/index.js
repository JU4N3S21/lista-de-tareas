//Añadir tarea

const boton = document.querySelector('.añadir')
const txtAñadir = document.querySelector('.txtAñadir')

boton.addEventListener('click', function() {
    const nuevaTarea = document.createElement('div')
    nuevaTarea.classList.add('task')
    nuevaTarea.innerHTML=`
            <div class="task-left">
                <span class="checkmark"></span>
                <p>${txtAñadir.value}</p>
            </div>
            <button><img src="./img/papelera-de-reciclaje.png" alt=""></button>
        `
    const añadirHtml = document.querySelector('.tasks')
    añadirHtml.appendChild(nuevaTarea)
    console.log(nuevaTarea)
    // Llamar funciona contar pendientes
    contarPendientes()
})

//Borrar tarea
const tasks = document.querySelector('.tasks')
tasks.addEventListener('click', function(event){
    if (event.target.matches('img')){
        event.target.closest('.task')
        .remove()
        console.log('click a la papelera')
    }

    if (event.target.matches('.checkmark')){
        const task = event.target.closest('.task')
        task.classList.toggle('completada')
    }

    // Llamar funciona contar pendientes
    contarPendientes()
})

//Marcar tarea como completada
function contarPendientes(){
    // 1. Seleccionar todas las tareas pendientes
    const pendientes = document.querySelectorAll('.task:not(.completada)')
    // 2. Contar cuentas son con .length
    const cantidad = pendientes.length
    // 3. Sekeccionar el span y actualizar su texto
    const span = document.querySelector('.contador')
    span.textContent = cantidad
}

//Cada vez uqe se incie la pagina
document.addEventListener('DOMContentLoaded', function(){
    contarPendientes()
})

//Logica de botones
const btnTodas = document.querySelector('.btn-todas')
btnTodas.addEventListener('click', function(){
    const todas = document.querySelectorAll('.task')
    todas.forEach(function(toda){
        toda.style.display = 'flex'
    })
})

const btnPendientes = document.querySelector('.btn-pendientes')
btnPendientes.addEventListener('click', function(){
    const pendientes = document.querySelectorAll('.task:not(.completada)')
    pendientes.forEach(function(pendiente){
        pendiente.style.display = 'flex'
    })
    const completadas = document.querySelectorAll('.task.completada')
    completadas.forEach(function(completada){
        completada.style.display = 'none'
    })
})

const btnCompletadas = document.querySelector('.btn-completadas')
btnCompletadas.addEventListener('click', function(){
    const completadas = document.querySelectorAll('.task.completada')
    completadas.forEach(function(completada){
        completada.style.display = 'flex'
    })
    const pendientes = document.querySelectorAll('.task:not(.completada)')
    pendientes.forEach(function(pendiente){
        pendiente.style.display = 'none'
    })
})

//Cambiar color de botones


// ✅ La función va afuera, definida una sola vez
function cambiarActivo(botonActivo) {
    const botones = document.querySelectorAll('.botones button')
    botones.forEach(function(boton) {
        boton.classList.remove('activo')
    })
    botonActivo.classList.add('activo')
}

// Y se llama dentro de cada botón
btnTodas.addEventListener('click', function(){
    cambiarActivo(this)
    // ...resto del código
})

btnPendientes.addEventListener('click', function(){
    cambiarActivo(this)
    // ...resto del código
})

btnCompletadas.addEventListener('click', function(){
    cambiarActivo(this)
    // ...resto del código
})