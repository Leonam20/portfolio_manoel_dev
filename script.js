// ==========================================================================
// ZONE D'ÉDITION — METTRE À JOUR VOS PROJETS ICI
// ==========================================================================
const PROJETS = [
  {
    id: "y-catalyst",
    titre: "Y-Catalyst",
    categorie: { fr: "Plateforme d'accompagnement", en: "Mentorship Platform" },
    defi: {
      fr: "Créer un espace digital qui inspire confiance, optimise les tunnels de conversion et génère des leads qualifiés.",
      en: "Create a digital space that builds trust, optimizes conversion funnels, and generates highly qualified leads."
    },
    stack: ["WordPress", "Elementor"],
    lien: "https://y-catalyst.xo.je/wp",
    images: ["01.png", "02.png", "03.png","04.png","05.png","07.png","08.png","09.png","10.png","11.png","12.png"]
  },
  {
    id: "forge",
    titre: "FORGE",
    categorie: { fr: "Espace de coworking", en: "Coworking Space" },
    defi: {
      fr: "Système de réservation fluide, asynchrone et mobile-first, avec gestion automatisée des disponibilités.",
      en: "Seamless, asynchronous, and mobile-first booking system with automated real-time availability management."
    },
    stack: ["WordPress", "Plugin custom", "JavaScript", "MySQL"],
    lien: "https://leonam20.github.io/forge_reality",
    images: ["01.png", "02.png", "03.png","04.png","05.png","06.png"]
  },
  {
    id: "ibalade",
    titre: "Ibalade",
    categorie: { fr: "Mobilier haut de gamme", en: "Premium Furniture Store" },
    defi: {
      fr: "Valoriser des produits premium d'architecture d'intérieur avec une expérience e-commerce immersive.",
      en: "Showcase premium interior design products through an immersive and visual e-commerce experience."
    },
    stack: ["HTML5", "CSS", "PHP", "MY SQL"],
    lien: "#",
    images: ["01.png", "02.png", "03.png","04.png","05.png","06.png","07.png","08.png"]
  },
  {
    id: "bistro-elegance",
    titre: "Bistro Élégance",
    categorie: { fr: "Restaurant raffiné", en: "Fine Dining Restaurant" },
    defi: {
      fr: "Interface épurée et haute couture culinaire reflétant l'identité d'une table gastronomique.",
      en: "Sleek and high-end interface reflecting the premium identity of a gastronomic establishment."
    },
    stack: ["HTML5", "CSS", "JavaScript"],
    lien: "https://leonam20.github.io/bistro_elegance/",
    images: ["01.png", "02.png", "03.png","04.png"]
  },
  {
    id: "crispy-kitchen",
    titre: "Crispy Kitchen",
    categorie: { fr: "Restauration rapide", en: "Fast Food Ordering" },
    defi: {
      fr: "Site ultra-rapide optimisé pour les conversions massives et la commande en ligne instantanée.",
      en: "Ultra-fast performance-driven website built for high conversion rates and instant online food delivery."
    },
    stack: ["HTML5", "CSS", "JavaScript"],
    lien: "https://leonam20.github.io/crispy_kitchen/",
    images: ["01.png", "02.png", "03.png","04.png","05.png","06.png","07.png","08.png"]
  }
];

// ==========================================================================
// ⚙️ CONFIG CONTACT
// ==========================================================================
const CONFIG = {
  email: "emanoelitognitabou@gmail.com",
  whatsapp: "+2290197366652", 
  nom: "GNITABOU"
};

// ==========================================================================
//  TRADUCTION DICTIONNAIRE (i18n AUTOMATIQUE)
// ==========================================================================
const TRANSLATIONS = {
  fr: {
    nav_contact: "Me contacter",
    hero_title: "Développeur WordPress &amp; Full-Stack",
    hero_subtitle: "Je conçois des architectures web robustes, des extensions sur-mesure performantes et des interfaces d'élite ciselées au pixel près.",
    hero_cta_portfolio: "Découvrir mes projets",
    hero_cta_contact: "Lancer un projet",
    stack_title: "Stack Technique &amp; Écosystème",
    portfolio_title: "Projets Récents",
    contact_title: "Démarrons une collaboration",
    channel_email: "Via Email",
    channel_whatsapp: "Via WhatsApp",
    label_name: "Votre nom complet",
    label_email: "Votre adresse email",
    label_type: "Type de projet",
    label_desc: "Décrivez votre projet",
    err_name: "Ce champ est requis.",
    err_email: "Veuillez entrer une adresse email valide.",
    err_type: "Veuillez sélectionner un type de projet.",
    err_desc: "Veuillez décrire brièvement vos besoins.",
    btn_submit_email: "Envoyer le brief par Email",
    btn_submit_whatsapp: "Ouvrir la discussion sur WhatsApp",
    form_success: "✓ Redirection en cours...",
    modal_defi_title: "Le Défi Métier",
    modal_tech_title: "Technologies déployées",
    modal_btn_visit: "Visiter le site en ligne",
    opt_default: "Choisir une option...",
    opt_vitrine: "Site vitrine &amp; Corporate",
    opt_ecommerce: "E-commerce &amp; WooCommerce",
    opt_plugin: "Développement d'extension sur-mesure",
    opt_autre: "Autre projet applicatif"
  },
  en: {
    nav_contact: "Contact Me",
    hero_title: "WordPress &amp; Full-Stack Developer",
    hero_subtitle: "I engineer bulletproof web architectures, high-performance custom plugins, and elite user experiences pixel-crafted for scaling.",
    hero_cta_portfolio: "Explore My Work",
    hero_cta_contact: "Start a Project",
    stack_title: "Technical Stack &amp; Ecosystem",
    portfolio_title: "Recent Projects",
    contact_title: "Let's Start a Project Together",
    channel_email: "Via Email",
    channel_whatsapp: "Via WhatsApp",
    label_name: "Your full name",
    label_email: "Your email address",
    label_type: "Project Type",
    label_desc: "Project details",
    err_name: "This field is required.",
    err_email: "Please enter a valid email address.",
    err_type: "Please select a project type.",
    err_desc: "Please briefly describe your requirements.",
    btn_submit_email: "Send Brief via Email",
    btn_submit_whatsapp: "Open Chat on WhatsApp",
    form_success: "✓ Redirecting now...",
    modal_defi_title: "The Business Challenge",
    modal_tech_title: "Technologies Deployed",
    modal_btn_visit: "Visit Live Website",
    opt_default: "Select an option...",
    opt_vitrine: "Corporate &amp; Showcase Website",
    opt_ecommerce: "E-commerce &amp; WooCommerce Store",
    opt_plugin: "Custom Plugin Engineering",
    opt_autre: "Other Custom Project"
  }
};

let currentLang = "fr";

// ==========================================================================
// MACHINE LOGIQUE APPLICATIVE
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    detectLanguage();
    translateUI();
    initProjectSelectOptions();
    initPortfolioGrid();
    initContactForm();
    initModalEvents();
});

function detectLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    currentLang = browserLang.startsWith("en") ? "en" : "fr";
}

function translateUI() {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (TRANSLATIONS[currentLang][key]) {
            element.innerHTML = TRANSLATIONS[currentLang][key];
        }
    });
}

function initProjectSelectOptions() {
    const select = document.getElementById("form-type");
    if (!select) return;
    
    select.innerHTML = `
        <option value="" disabled selected>${TRANSLATIONS[currentLang].opt_default}</option>
        <option value="Site vitrine">${TRANSLATIONS[currentLang].opt_vitrine}</option>
        <option value="E-commerce">${TRANSLATIONS[currentLang].opt_ecommerce}</option>
        <option value="Plugin custom">${TRANSLATIONS[currentLang].opt_plugin}</option>
        <option value="Autre">${TRANSLATIONS[currentLang].opt_autre}</option>
    `;
}

function initPortfolioGrid() {
    const grid = document.getElementById("portfolio-grid");
    if (!grid) return;

    grid.innerHTML = PROJETS.map(projet => {
        const coverSrc = `images/${projet.id}/${projet.images[0]}`;
        const catText = projet.categorie[currentLang] || projet.categorie['fr'];
        const defiText = projet.defi[currentLang] || projet.defi['fr'];
        
        return `
            <article class="project-card" data-id="${projet.id}">
                <div class="project-cover">
                    <img src="${coverSrc}" alt="${projet.titre}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="project-placeholder-img"><i class="ti ti-photo"></i></div>
                </div>
                <div class="project-info">
                    <span class="project-cat">${catText}</span>
                    <h3 class="project-title">${projet.titre}</h3>
                    <p class="project-desc">${defiText}</p>
                </div>
            </article>
        `;
    }).join('');

    document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("click", () => openModal(card.dataset.id));
    });
}

/* --- MODALE & SYSTEME CAROUSEL --- */
let currentProject = null;
let currentSlideIndex = 0;

function openModal(projectId) {
    const projet = PROJETS.find(p => p.id === projectId);
    if (!projet) return;
    
    currentProject = projet;
    currentSlideIndex = 0;

    document.getElementById("modal-project-cat").textContent = projet.categorie[currentLang];
    document.getElementById("modal-project-title").textContent = projet.titre;
    document.getElementById("modal-project-defi").textContent = projet.defi[currentLang];
    document.getElementById("modal-project-link").href = projet.lien;

    const tagsContainer = document.getElementById("modal-project-tags");
    tagsContainer.innerHTML = projet.stack.map(tech => `<span class="tech-tag">${tech}</span>`).join('');

    buildCarousel();

    const modal = document.getElementById("portfolio-modal");
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("portfolio-modal");
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentProject = null;
}

function buildCarousel() {
    const track = document.getElementById("modal-carousel-track");
    const dotsContainer = document.getElementById("carousel-dots");
    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");

    if (!currentProject.images || currentProject.images.length === 0) {
        track.innerHTML = `<div class="carousel-slide"><div class="project-placeholder-img"><i class="ti ti-photo"></i></div></div>`;
        dotsContainer.innerHTML = "";
        prevBtn.style.display = "none";
        nextBtn.style.display = "none";
        return;
    }

    track.innerHTML = currentProject.images.map(imgName => `
        <div class="carousel-slide">
            <img src="images/${currentProject.id}/${imgName}" alt="" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="project-placeholder-img"><i class="ti ti-photo"></i></div>
        </div>
    `).join('');

    if (currentProject.images.length > 1) {
        prevBtn.style.display = "flex";
        nextBtn.style.display = "flex";
        dotsContainer.innerHTML = currentProject.images.map((_, i) => `
            <button class="carousel-dot ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="Slide ${i+1}"></button>
        `).join('');
        
        document.querySelectorAll(".carousel-dot").forEach(dot => {
            dot.addEventListener("click", (e) => goToSlide(parseInt(e.target.dataset.slide)));
        });
    } else {
        prevBtn.style.display = "none";
        nextBtn.style.display = "none";
        dotsContainer.innerHTML = "";
    }

    updateCarouselView();
}

function goToSlide(index) {
    if (!currentProject) return;
    const totalSlides = currentProject.images.length;
    if (index >= totalSlides) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = totalSlides - 1;
    else currentSlideIndex = index;
    updateCarouselView();
}

function updateCarouselView() {
    const track = document.getElementById("modal-carousel-track");
    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    document.querySelectorAll(".carousel-nav .carousel-dot").forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentSlideIndex);
    });
}

function initModalEvents() {
    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("modal-close-overlay").addEventListener("click", closeModal);
    document.getElementById("carousel-prev").addEventListener("click", () => goToSlide(currentSlideIndex - 1));
    document.getElementById("carousel-next").addEventListener("click", () => goToSlide(currentSlideIndex + 1));
    window.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
}

/* --- FORMULAIRE DUAL-CANAL INTELLIGENT --- */
let selectedChannel = "email";

function initContactForm() {
    const channelBtns = document.querySelectorAll(".channel-btn");
    const form = document.getElementById("contact-form");
    const submitBtn = document.getElementById("submit-btn");
    const submitIcon = document.getElementById("submit-icon");
    const submitText = document.getElementById("submit-text");

    channelBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            channelBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedChannel = btn.dataset.channel;

            // Mutation visuelle dynamique de l'interface du bouton de validation
            if (selectedChannel === "whatsapp") {
                submitBtn.classList.add("channel-whatsapp");
                submitIcon.className = "ti ti-brand-whatsapp";
                submitText.setAttribute("data-i18n", "btn_submit_whatsapp");
            } else {
                submitBtn.classList.remove("channel-whatsapp");
                submitIcon.className = "ti ti-mail";
                submitText.setAttribute("data-i18n", "btn_submit_email");
            }
            translateUI();
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (validateForm()) {
            executeRedirection();
        }
    });
}

function validateForm() {
    let isValid = true;
    const fields = ["name", "email", "type", "desc"];
    
    fields.forEach(field => {
        const input = document.getElementById(`form-${field}`);
        let stateValid = true;

        if (field === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            stateValid = emailRegex.test(input.value.trim());
        } else if (field === "type") {
            stateValid = input.value !== "";
        } else {
            stateValid = input.value.trim() !== "";
        }

        if (!stateValid) {
            input.parentElement.classList.add("invalid");
            isValid = false;
        } else {
            input.parentElement.classList.remove("invalid");
        }
    });

    return isValid;
}

function executeRedirection() {
    const nom = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const type = document.getElementById("form-type").value;
    const desc = document.getElementById("form-desc").value.trim();

    const successIndicator = document.getElementById("form-success");
    successIndicator.style.display = "block";

    let url = "";
    if (selectedChannel === "email") {
        url = `mailto:${CONFIG.email}?subject=[PROJET] ${encodeURIComponent(type)}&body=${encodeURIComponent(`Nom : ${nom}\nEmail : ${email}\nProjet : ${type}\n\nDescription :\n${desc}`)}`;
    } else {
        url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(`Bonjour ${CONFIG.nom} \n\nNom : ${nom}\nEmail : ${email}\nProjet : ${type}\n\nDescription :\n${desc}`)}`;
    }

    setTimeout(() => {
        successIndicator.style.display = "none";
        window.location.href = url;
        document.getElementById("contact-form").reset();
    }, 1000);
}