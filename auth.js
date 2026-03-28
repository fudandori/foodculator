// 1. Envolvemos TODO en el evento DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    
    // Capturamos los elementos UNA SOLA VEZ al cargar
    const loginScreen = document.getElementById('login-screen');
    const mainApp = document.getElementById('main-app');
    const userDisplayName = document.getElementById('user-display-name');
    const btnLogin = document.getElementById('btn-login');
    const btnLogout = document.getElementById('btn-logout');

    // 2. Definimos el observador de Firebase
    firebase.auth().onAuthStateChanged((user) => {
        // Verificamos que los divs existan por si acaso
        if (!loginScreen || !mainApp) {
            console.error("Error: No se encuentran los contenedores en el HTML");
            return;
        }

        if (user) {
            cargarMenuDelDia();
            loginScreen.style.display = 'none';
            mainApp.style.display = 'block';
            if (userDisplayName) {
                userDisplayName.textContent = `Hola, ${user.displayName}`;
            }
            console.log("Usuario detectado:", user.uid);
        }
    });

    // 3. Asignamos los eventos de los botones dentro de este bloque
    if (btnLogin) {
        btnLogin.addEventListener('click', () => {
            const provider = new firebase.auth.GoogleAuthProvider();
            provider.setCustomParameters({ prompt: 'select_account' });
            firebase.auth().signInWithPopup(provider);
        });
    }

    if (btnLogout) {
        btnLogout.addEventListener('click', () => {
            firebase.auth().signOut();
        });
    }
});