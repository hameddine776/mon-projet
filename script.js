// Attendre que le DOM soit complètement chargé
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Maison Trio - Site chargé avec succès !');
    
    // Initialiser toutes les fonctionnalités
    initNavigation();
    initScrollSpy();
    initForms();
    initDownloadGuide();
    initAnimations();
    updateCurrentYear();
    
    console.log('✅ Toutes les fonctionnalités sont initialisées !');
});

// ===== NAVIGATION FLUIDE =====
function initNavigation() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Calculer la position avec offset pour la navbar fixe
                const offsetTop = targetElement.offsetTop - 80;
                
                // Scroll fluide vers la section
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Fermer le menu mobile si ouvert
                closeMobileMenu();
                
                // Mettre à jour la navigation active
                updateActiveNavLink(targetId);
            }
        });
    });
}

// Fermer le menu mobile
function closeMobileMenu() {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
    }
}

// ===== SCROLL SPY =====
function initScrollSpy() {
    // Mettre à jour la navigation active au scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                updateActiveNavLink('#' + sectionId);
            }
        });
        
        // Effet de la navbar au scroll
        updateNavbarOnScroll();
    });
}

// Mettre à jour le lien actif
function updateActiveNavLink(activeId) {
    const navLinks = document.querySelectorAll('#mainNav .nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === activeId) {
            link.classList.add('active');
        }
    });
}

// Effet de la navbar au scroll
function updateNavbarOnScroll() {
    const navbar = document.getElementById('mainNav');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    }
}

// ===== FORMULAIRES =====
function initForms() {
    // Formulaire Coiffeur
    const coiffeurForm = document.getElementById('coiffeurForm');
    if (coiffeurForm) {
        coiffeurForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'coiffeur');
        });
    }
    
    // Formulaire Restaurant
    const restaurantForm = document.getElementById('restaurantForm');
    if (restaurantForm) {
        restaurantForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'restaurant');
        });
    }
    
    // Formulaire Couture
    const coutureForm = document.getElementById('coutureForm');
    if (coutureForm) {
        coutureForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this, 'couture');
        });
    }
}

// Gérer la soumission des formulaires
function handleFormSubmission(form, formType) {
    // Validation du formulaire
    if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
    }
    
    // Récupérer les données du formulaire
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });
    
    // Sauvegarder la demande
    saveDemand(formType, data);
    
    // Récupérer le bouton de soumission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Désactiver le bouton et afficher le chargement
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Envoi en cours...';
    
    // Simuler l'envoi (remplacer par votre logique d'API)
    setTimeout(() => {
        // Réactiver le bouton
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Afficher le message de succès
        showSuccessMessage(form, formType);
        
        // Réinitialiser le formulaire
        form.reset();
        form.classList.remove('was-validated');
        
        // Fermer la modale si présente
        closeModal(form);
        
    }, 2000);
}

// Afficher le message de succès
function showSuccessMessage(form, formType) {
    const messages = {
        'coiffeur': 'Votre demande de rendez-vous a été envoyée ! Nous vous recontactons rapidement.',
        'restaurant': 'Votre réservation a été enregistrée ! Nous vous confirmons par téléphone.',
        'couture': 'Votre demande de création a été reçue ! Notre couturière vous contacte sous 24h.'
    };
    
    const successDiv = document.createElement('div');
    successDiv.className = 'alert alert-success mt-3';
    successDiv.innerHTML = `
        <i class="fas fa-check-circle me-2"></i>
        ${messages[formType]}
    `;
    
    form.appendChild(successDiv);
    
    // Supprimer le message après 5 secondes
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.remove();
        }
    }, 5000);
}

// Fermer la modale
function closeModal(form) {
    const modal = form.closest('.modal');
    if (modal) {
        const bsModal = bootstrap.Modal.getInstance(modal);
        if (bsModal) {
            setTimeout(() => bsModal.hide(), 2000);
        }
    }
}

// ===== TÉLÉCHARGEMENT DU GUIDE =====
function initDownloadGuide() {
    const downloadBtn = document.getElementById('downloadGuide');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            downloadMensurationsGuide();
        });
    }
}

// Télécharger le guide des mensurations
function downloadMensurationsGuide() {
    const content = `GUIDE DES MENSURATIONS - MAISON TRIO
===============================================

MENSURATIONS NÉCESSAIRES :
--------------------------
• Tour de poitrine (cm)
• Tour de taille (cm)
• Tour de hanches (cm)
• Longueur désirée (cm)
• Tour de bras (cm)
• Tour de cou (cm)
• Hauteur d'épaule (cm)

CONSEILS DE MESURE :
--------------------
1. Utilisez un mètre ruban souple
2. Mesurez-vous en sous-vêtements
3. Ne serrez pas le mètre ruban
4. Demandez de l'aide si nécessaire
5. Prenez les mesures le matin

EXEMPLES DE MESURES :
---------------------
• Robe : Poitrine + Taille + Hanches + Longueur
• Boubou : Poitrine + Longueur totale
• Costume : Poitrine + Taille + Longueur veste + Pantalon

CONTACT :
---------
📞 Téléphone : +33 1 23 45 67 89
📧 Email : contact@maisontrio.fr
💬 WhatsApp : +33 1 23 45 67 89

Merci de votre confiance !
L'équipe Maison Trio`;

    // Créer le blob et télécharger
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'guide-mensurations-maison-trio.txt';
    
    // Déclencher le téléchargement
    document.body.appendChild(a);
    a.click();
    a.remove();
    
    // Nettoyer l'URL
    URL.revokeObjectURL(url);
    
    // Feedback visuel
    showDownloadFeedback();
}

// Afficher le feedback de téléchargement
function showDownloadFeedback() {
    const downloadBtn = document.getElementById('downloadGuide');
    const originalText = downloadBtn.innerHTML;
    
    downloadBtn.innerHTML = '<i class="fas fa-check me-2"></i>Téléchargé !';
    downloadBtn.classList.add('btn-success');
    downloadBtn.classList.remove('btn-outline-purple');
    
    setTimeout(() => {
        downloadBtn.innerHTML = originalText;
        downloadBtn.classList.remove('btn-success');
        downloadBtn.classList.add('btn-outline-purple');
    }, 3000);
}

// ===== ANIMATIONS =====
function initAnimations() {
    // Observer pour les animations au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observer tous les éléments avec la classe animate-on-scroll
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ===== UTILITAIRES =====
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ===== GESTION DES ERREURS =====
window.addEventListener('error', function(e) {
    console.error('❌ Erreur JavaScript détectée:', e.error);
});

// ===== PERFORMANCE =====
// Optimisation du scroll
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
}

function updateOnScroll() {
    updateNavbarOnScroll();
    ticking = false;
}

window.addEventListener('scroll', requestTick);

// ===== ACCESSIBILITÉ =====
// Gestion du clavier pour la navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Fermer les modales avec Échap
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            const bsModal = bootstrap.Modal.getInstance(modal);
            if (bsModal) {
                bsModal.hide();
            }
        });
    }
});

// Amélioration de l'accessibilité des liens
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.setAttribute('tabindex', '0');
    link.setAttribute('role', 'button');
});

// ===== SYSTÈME ADMIN =====
function initAdminSystem() {
    const adminForm = document.getElementById('adminForm');
    if (adminForm) {
        adminForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAdminLogin(this);
        });
    }
}

// Gérer la connexion admin
function handleAdminLogin(form) {
    const username = form.querySelector('input[name="username"]').value;
    const password = form.querySelector('input[name="password"]').value;
    
    // Identifiants admin (à changer en production)
    if (username === 'admin' && password === 'admin123') {
        showAdminDashboard();
        loadAllDemands();
    } else {
        showAdminError('Identifiants incorrects. Utilisez admin/admin123');
    }
}

// Afficher le dashboard admin
function showAdminDashboard() {
    const dashboard = document.getElementById('adminDashboard');
    const form = document.getElementById('adminForm');
    
    if (dashboard && form) {
        form.style.display = 'none';
        dashboard.style.display = 'block';
        
        // Ajouter un bouton de déconnexion
        const logoutBtn = document.createElement('button');
        logoutBtn.className = 'btn btn-outline-danger btn-sm mb-3';
        logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt me-2"></i>Déconnexion';
        logoutBtn.onclick = logoutAdmin;
        dashboard.insertBefore(logoutBtn, dashboard.firstChild);
    }
}

// Déconnexion admin
function logoutAdmin() {
    const dashboard = document.getElementById('adminDashboard');
    const form = document.getElementById('adminForm');
    
    if (dashboard && form) {
        dashboard.style.display = 'none';
        form.style.display = 'block';
        form.reset();
        
        // Supprimer le bouton de déconnexion
        const logoutBtn = dashboard.querySelector('.btn-outline-danger');
        if (logoutBtn) logoutBtn.remove();
    }
}

// Afficher une erreur admin
function showAdminError(message) {
    const form = document.getElementById('adminForm');
    if (form) {
        // Supprimer les anciens messages d'erreur
        const oldError = form.querySelector('.alert-danger');
        if (oldError) oldError.remove();
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'alert alert-danger mt-3';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-triangle me-2"></i>${message}`;
        form.appendChild(errorDiv);
        
        setTimeout(() => errorDiv.remove(), 5000);
    }
}

// Charger toutes les demandes
function loadAllDemands() {
    // Simuler le chargement des demandes depuis le localStorage
    const demands = {
        coiffeur: JSON.parse(localStorage.getItem('coiffeurDemands') || '[]'),
        restaurant: JSON.parse(localStorage.getItem('restaurantDemands') || '[]'),
        couture: JSON.parse(localStorage.getItem('coutureDemands') || '[]')
    };
    
    displayDemands('coiffeurDemands', demands.coiffeur, 'coiffeur');
    displayDemands('restaurantDemands', demands.restaurant, 'restaurant');
    displayDemands('coutureDemands', demands.couture, 'couture');
}

// Afficher les demandes
function displayDemands(containerId, demands, type) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (demands.length === 0) {
        container.innerHTML = `<p class="text-muted">Aucune demande de ${type} pour le moment.</p>`;
        return;
    }
    
    let html = '';
    demands.forEach((demand, index) => {
        html += `
            <div class="demand-item">
                <h6>Demande #${index + 1}</h6>
                <div class="demand-meta">
                    <strong>Nom:</strong> ${demand.name}<br>
                    <strong>Téléphone:</strong> ${demand.phone}<br>
                    ${demand.service ? `<strong>Service:</strong> ${demand.service}<br>` : ''}
                    ${demand.type ? `<strong>Type:</strong> ${demand.type}<br>` : ''}
                    ${demand.guests ? `<strong>Personnes:</strong> ${demand.guests}<br>` : ''}
                    ${demand.email ? `<strong>Email:</strong> ${demand.email}<br>` : ''}
                    ${demand.message ? `<strong>Message:</strong> ${demand.message}<br>` : ''}
                    <strong>Date:</strong> ${new Date().toLocaleDateString()}
                </div>
                <button class="btn btn-sm btn-outline-danger mt-2" onclick="deleteDemand('${type}', ${index})">
                    <i class="fas fa-trash me-1"></i>Supprimer
                </button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Supprimer une demande
function deleteDemand(type, index) {
    const demands = JSON.parse(localStorage.getItem(`${type}Demands`) || '[]');
    demands.splice(index, 1);
    localStorage.setItem(`${type}Demands`, JSON.stringify(demands));
    loadAllDemands();
}

// Sauvegarder une demande (appelé depuis les formulaires)
function saveDemand(type, data) {
    const demands = JSON.parse(localStorage.getItem(`${type}Demands`) || '[]');
    demands.push(data);
    localStorage.setItem(`${type}Demands`, JSON.stringify(demands));
}



// Initialiser le système admin
initAdminSystem();

console.log('🎯 Script Maison Trio chargé et prêt !');

