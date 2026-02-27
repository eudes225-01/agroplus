// Gestion des comptes à rebours
document.addEventListener('DOMContentLoaded', function() {
    initCountdowns();
});

function initCountdowns() {
    const countdowns = document.querySelectorAll('.countdown');
    
    countdowns.forEach(countdown => {
        const endDate = countdown.getAttribute('data-end');
        updateCountdown(countdown, endDate);
        
        // Mettre à jour toutes les secondes
        setInterval(() => {
            updateCountdown(countdown, endDate);
        }, 1000);
    });
}

function updateCountdown(element, endDate) {
    const end = new Date(endDate).getTime();
    const now = new Date().getTime();
    const distance = end - now;
    
    if (distance < 0) {
        element.innerHTML = 'Offre expirée';
        return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    
    element.querySelector('.days').textContent = days.toString().padStart(2, '0');
    element.querySelector('.hours').textContent = hours.toString().padStart(2, '0');
    element.querySelector('.minutes').textContent = minutes.toString().padStart(2, '0');
}