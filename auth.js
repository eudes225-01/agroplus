// Gestion de l'authentification
document.addEventListener('DOMContentLoaded', function () {
    initAuth();
});

function initAuth() {
    const googleAuthBtn = document.getElementById('googleAuth');
    const loginForm = document.getElementById('loginForm');
    const switchToRegister = document.getElementById('switchToRegister');
    const authBtn = document.getElementById('auth-button');
    const authModal = document.getElementById('authModal');

    // ✅ Ouvrir le modal de connexion
    authBtn.addEventListener('click', function (e) {
        e.preventDefault();
        authModal.style.display = 'flex';
        authModal.style.animation = 'fadeIn 0.3s ease';
        document.body.style.overflow = 'hidden';
    });

    // ✅ Connexion avec Google
    googleAuthBtn.addEventListener('click', function (e) {
        e.preventDefault();
        signInWithGoogle();
    });

    // ✅ Connexion avec email/mot de passe
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        const password = this.querySelector('input[type="password"]').value;
        signInWithEmail(email, password);
    });

    // ✅ Basculer vers inscription
    switchToRegister.addEventListener('click', function (e) {
        e.preventDefault();
        alert('Fonctionnalité d\'inscription à implémenter');
    });

    // ✅ Fermer le modal quand on clique sur la croix
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', () => {
            authModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    });

    // ✅ Fermer le modal quand on clique en dehors
    window.addEventListener('click', function (e) {
        if (e.target === authModal) {
            authModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// 🔐 Simulation de connexion Google
function signInWithGoogle() {
    console.log('Tentative de connexion avec Google...');
    setTimeout(() => {
        updateAuthUI(true);
        document.getElementById('authModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 1000);
}

// 🔐 Simulation de connexion Email
function signInWithEmail(email, password) {
    console.log(`Connexion avec ${email}`);
    setTimeout(() => {
        updateAuthUI(true);
        document.getElementById('authModal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 1000);
}

// ✅ Mise à jour du bouton après connexion
function updateAuthUI(isLoggedIn) {
    const authButton = document.getElementById('auth-button');
    if (isLoggedIn) {
        authButton.innerHTML = '<i class="fas fa-user"></i> Mon compte';
    } else {
        authButton.innerHTML = '<i class="fas fa-user"></i> Se connecter';
    }
}
