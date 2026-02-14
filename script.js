/* --- script.js --- */

// 1. RELOJ EN LA BARRA DE TAREAS
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // el '0' debe ser '12'
    
    document.getElementById('clock').innerText = `${hours}:${minutes} ${ampm}`;
}
setInterval(updateClock, 1000);
updateClock();

// 2. BOTÓN "NO" ESCAPISTA (NIVEL EXTREMO)
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const bsod = document.getElementById('bsod');

// Frases para Kuromi enojada
const angryPhrases = [
    "¡NO!", 
    "COMO K NO MALDITA", 
    "OYE", 
    "PQ LE DAS QUE NO WE XDD, MALDITA",
    "SIOKENTIENDOCHAU"
];
let phraseIndex = 0;

noBtn.addEventListener('mouseover', () => {
    // Moverlo a una posición aleatoria en la ventana
    // Usamos 'fixed' para que se pueda ir a CUALQUIER parte de la pantalla, no solo la ventanita
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.zIndex = "1000"; // Que se ponga encima de todo

    // Cambiar texto
    noBtn.innerText = angryPhrases[phraseIndex];
    phraseIndex = (phraseIndex + 1) % angryPhrases.length;
});

// 3. BOTÓN "SÍ" -> PINK SCREEN OF DEATH
yesBtn.addEventListener('click', () => {
    
    // Lanzar confeti primero
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#000', '#800080', '#ffffff'] // Negro, Morado, Blanco
    });

    // Esperar 1.5 segundos y pum, pantallazo rosa
    setTimeout(() => {
        bsod.classList.remove('hidden'); // Mostramos la pantalla final
        
        // Efecto de sonido (opcional, visualmente es impactante)
    }, 1500);
});

// 4. (Opcional) Hacer las ventanas arrastrables
// Esto le da el toque REAL de Windows.
const windows = document.querySelectorAll('.xp-window');

windows.forEach(win => {
    const header = win.querySelector('.title-bar');
    if(!header) return;

    let isDragging = false;
    let offsetX, offsetY;

    header.addEventListener('mousedown', (e) => {
        isDragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        // Poner la ventana clickeada al frente
        windows.forEach(w => w.style.zIndex = "10");
        win.style.zIndex = "50";
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            win.style.left = `${e.clientX - offsetX}px`;
            win.style.top = `${e.clientY - offsetY}px`;
            win.style.transform = 'none'; // Quitar el transform CSS para que el drag funcione bien
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
});