// --- LÓGICA DE SIMULACIÓN DE INICIO DE SESIÓN ---

// Array para simular las ideas a las que el usuario ya ha votado
let votedIdeas = {};

function simularLogin(event) {
    // Evita que el formulario se envíe realmente (comportamiento por defecto)
    event.preventDefault();

    // Simulación de validación (sólo comprueba que los campos no estén vacíos)
    const form = document.getElementById('login-form');
    let allFilled = true;
    form.querySelectorAll('input').forEach(input => {
        if (!input.value) {
            allFilled = false;
        }
    });

    if (allFilled) {
        // Oculta la pantalla de login
        document.getElementById('login-screen').classList.add('hidden');
        // Muestra el contenido principal de la aplicación
        document.getElementById('main-content').classList.remove('hidden');
        console.log("Simulación de inicio de sesión exitosa. Voto no guardado en el servidor.");
    } else {
        alert("Por favor, rellena todos los campos para la simulación de registro.");
    }
}


// --- LÓGICA DE SIMULACIÓN DE REACCIONES ---

function increaseReaction(buttonElement, reactionType, ideaId) {
    // Si la ideaId no está en nuestro objeto, la inicializamos
    if (!votedIdeas[ideaId]) {
        votedIdeas[ideaId] = [];
    }
    
    // 1. Verificamos si el usuario ya ha votado esta reacción para esta idea (simulación)
    if (votedIdeas[ideaId].includes(reactionType)) {
        alert("Ya has reaccionado con '" + reactionType + "' a esta idea.");
        return; // Detiene la función
    }

    // 2. Encontramos el elemento <span> que muestra el número
    // Es el segundo hijo del botón (el texto, no el icono <i>)
    const countElement = buttonElement.querySelector('span');
    
    // 3. Obtenemos el número actual y lo convertimos a número entero
    let currentCount = parseInt(countElement.textContent);

    // 4. Aumentamos el contador en 1
    currentCount++;

    // 5. Actualizamos el número visible en la pantalla
    countElement.textContent = currentCount;

    // 6. Marcamos esta idea como votada para este tipo de reacción
    votedIdeas[ideaId].push(reactionType);

    // 7. Estilo visual: cambiamos el color del botón para indicar que ya se ha pulsado
    buttonElement.style.backgroundColor = '#fff0d9';
    buttonElement.style.borderColor = '#ff9900';
    buttonElement.style.color = '#ff9900';
    
    console.log(`Reacción '${reactionType}' para la idea '${ideaId}' incrementada. Total: ${currentCount}`);
}