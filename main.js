// Gestion de l'authentification
document.addEventListener('DOMContentLoaded', function() {
  initAuth();
});

function initAuth() {
  const googleAuthBtn = document.getElementById('googleAuth');
  const loginForm = document.getElementById('loginForm');
  const switchToRegister = document.getElementById('switchToRegister');
  
  // Connexion avec Google
  googleAuthBtn.addEventListener('click', function(e) {
      e.preventDefault();
      signInWithGoogle();
  });
  
  // Connexion avec email/mot de passe
  loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = this.querySelector('input[type="email"]').value;
      const password = this.querySelector('input[type="password"]').value;
      signInWithEmail(email, password);
  });
  
  // Basculer vers l'inscription
  switchToRegister.addEventListener('click', function(e) {
      e.preventDefault();
      // Ici vous pourriez basculer vers un formulaire d'inscription
      alert('Fonctionnalité d\'inscription à implémenter');
  });
}

// Connexion avec Google (simulée)
function signInWithGoogle() {
  // En pratique, vous utiliseriez Firebase Auth ou autre service
  console.log('Tentative de connexion avec Google');
  
  // Simulation de succès
  setTimeout(() => {
      updateAuthUI(true);
      document.getElementById('authModal').style.display = 'none';
      document.body.style.overflow = 'auto';
  }, 1000);
}

// Connexion avec email/mot de passe (simulée)
function signInWithEmail(email, password) {
  console.log(`Tentative de connexion avec ${email}`);
  
  // Simulation de succès
  setTimeout(() => {
      updateAuthUI(true);
      document.getElementById('authModal').style.display = 'none';
      document.body.style.overflow = 'auto';
  }, 1000);
}

// Mettre à jour l'UI après connexion
function updateAuthUI(isLoggedIn) {
  const authButton = document.getElementById('auth-button');
  
  if (isLoggedIn) {
      authButton.innerHTML = '<i class="fas fa-user"></i> Mon compte';
  } else {
      authButton.innerHTML = '<i class="fas fa-user"></i> Se connecter';
  }
}
document.addEventListener('DOMContentLoaded', function() {
  // Sélection des éléments
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  
  // Gestion du clic sur les boutons de filtre
  filterButtons.forEach(button => {
      button.addEventListener('click', () => {
          // Retire la classe active de tous les boutons
          filterButtons.forEach(btn => btn.classList.remove('active'));
          // Ajoute la classe active au bouton cliqué
          button.classList.add('active');
          
          const filterValue = button.getAttribute('data-filter');
          
          // Filtre les produits
          productCards.forEach(card => {
              if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                  card.style.display = 'block';
              } else {
                  card.style.display = 'none';
              }
          });
      });
  });
  
  // Animation pour le filtrage (optionnel)
  filterButtons.forEach(button => {
      button.addEventListener('click', function() {
          // Anime la transition des produits
          productCards.forEach(card => {
              if (card.style.display === 'block') {
                  card.style.opacity = '0';
                  setTimeout(() => {
                      card.style.opacity = '1';
                  }, 50);
              }
          });
      });
  });
});
// Mettre à jour le texte des boutons avec le nombre de produits
function updateFilterCounts() {
  filterButtons.forEach(button => {
      const filter = button.getAttribute('data-filter');
      let count;
      
      if (filter === 'all') {
          count = productCards.length;
      } else {
          count = document.querySelectorAll(`.product-card[data-category="${filter}"]`).length;
      }
      
      button.innerHTML = `${button.textContent.split(' (')[0]} (${count})`;
  });
}

// Appeler cette fonction au chargement
updateFilterCounts();
// Exemple de fonction de pagination
function paginateProducts(pageNumber, productsPerPage) {
  const startIndex = (pageNumber - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  
  productCards.forEach((card, index) => {
      if (index >= startIndex && index < endIndex) {
          card.style.display = 'block';
      } else {
          card.style.display = 'none';
      }
  });
}