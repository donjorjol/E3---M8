// --- MANEJO DE REGISTRO ---
const regForm = document.getElementById('registerForm');
if (regForm) {
    regForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const password = e.target.password.value;

        const res = await fetch('/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        alert(data.mensaje || data.error);
        if (res.ok) window.location.href = 'login.html';
    });
}

// --- MANEJO DE LOGIN ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const password = e.target.password.value;

        const res = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        if (data.token) {
            localStorage.setItem('token', data.token); 
            alert('¡Login exitoso! Ahora puedes consultar tu perfil abajo.');
            // Quitamos la redirección para probar el botón en la misma página
        } else {
            alert(data.error);
        }
    });
}

// --- FUNCIÓN PARA CONSULTAR PERFIL ---
async function verPerfil() {
    const token = localStorage.getItem('token');
    const display = document.getElementById('resultado');

    if (!token) {
        display.innerText = "❌ Error: No se encontró un token. Por favor inicia sesión.";
        return;
    }

    try {
        const res = await fetch('/perfil', {
            method: 'GET',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        const data = await res.json();
        
        // Si el token expiró o es inválido (403)
        if (!res.ok) {
            display.innerText = `⚠️ ${data.error}`;
        } else {
            display.innerText = JSON.stringify(data, null, 2);
        }
    } catch (error) {
        display.innerText = "❌ Error al conectar con el servidor.";
    }
}