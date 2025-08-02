document.addEventListener('DOMContentLoaded', function () {

    // --- LÓGICA DO CARROSSEL (JÁ EXISTENTE) ---
    const slides = document.querySelectorAll('.carousel-slide');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    if (slides.length > 0) {
        let currentSlide = 0;

        function showSlide(index) {
            slides.forEach((slide, i) => {
                slide.classList.remove('active');
                if (i === index) {
                    slide.classList.add('active');
                }
            });
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }

        if (nextBtn && prevBtn) {
            nextBtn.addEventListener('click', nextSlide);
            prevBtn.addEventListener('click', prevSlide);
        }

        showSlide(currentSlide);
    }


    // --- NOVA LÓGICA PARA O MENU HAMBÚRGUER ---
    const hamburgerBtn = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.nav-links');
    const menuOverlay = document.querySelector('.menu-overlay');
    const navLinks = document.querySelectorAll('.nav-links a');
    const body = document.body;

    function toggleMenu() {
        hamburgerBtn.classList.toggle('ativo');
        navMenu.classList.toggle('menu-aberto');
        menuOverlay.classList.toggle('ativo');
        body.classList.toggle('no-scroll');
    }

    if (hamburgerBtn && navMenu && menuOverlay) {
        // Evento para abrir/fechar com o clique no botão
        hamburgerBtn.addEventListener('click', toggleMenu);

        // Evento para fechar o menu ao clicar no overlay
        menuOverlay.addEventListener('click', toggleMenu);

        // Evento para fechar o menu ao clicar em um dos links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Apenas fecha se o menu estiver aberto
                if (navMenu.classList.contains('menu-aberto')) {
                    toggleMenu();
                }
            });
        });
    }
});


var logozoio = {
    delay: 500,
    distance: '50px',
    reset: true
}

var textos = {
    delay: 500,
    distance: '30px',
    reset: true
}

var botoes = {
    delay: 300,
    distance: '30px',
    reset: true
}




ScrollReveal().reveal('.section-number', {delay: 100, distance: '30px', reset: true});
ScrollReveal().reveal('.logo', logozoio);
ScrollReveal().reveal('.cta-button', botoes);
ScrollReveal().reveal('.titles', textos);
ScrollReveal().reveal('.carousel-container', {delay: 300, distance: '20px', reset: true});
ScrollReveal().reveal('.map-container', textos) 
ScrollReveal().reveal('.endereco', textos)
ScrollReveal().reveal('.sobre-texto', textos) 
ScrollReveal().reveal('.texto_footer', textos)
ScrollReveal().reveal('.footer', textos)
ScrollReveal().reveal('.nav-links', {delay: 300, distance: '30px', reset: true});
ScrollReveal().reveal('.Instagram', {delay: 200, distance: '40px', reset: false});
ScrollReveal().reveal('.WhatsApp', {delay: 400, distance: '30px', reset: false});
ScrollReveal().reveal('.servico1', {delay: 100, distance: '30px', reset: true});
ScrollReveal().reveal('.servico2', {delay: 150, distance: '30px', reset: true});
ScrollReveal().reveal('.servico3', {delay: 200, distance: '30px', reset: true});
ScrollReveal().reveal('.servico4', {delay: 250, distance: '30px', reset: true});
ScrollReveal().reveal('.servico5', {delay: 300, distance: '30px', reset: true});
ScrollReveal().reveal('.servico6', {delay: 350, distance: '30px', reset: true});



