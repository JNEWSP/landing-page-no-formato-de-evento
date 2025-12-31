// Script para a landing page do evento
document.addEventListener('DOMContentLoaded', function() {
    
    // Menu responsivo (hamburger)
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });
    
        // Fechar menu ao clicar em um link
        const navItems = document.querySelectorAll('.nav-links a');
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                navLinks.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            });
        });
    }
    
    // Contagem regressiva
    const countdownDate = new Date('Nov 19, 2024 20:00:00').getTime();
    
    // Elementos da contagem regressiva
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    // Botões de controle
    const pauseBtn = document.getElementById('pauseCountdown');
    const resumeBtn = document.getElementById('resumeCountdown');
    const resetBtn = document.getElementById('resetCountdown');
    
    let countdownInterval;
    let isPaused = false;
    let remainingTime = countdownDate - new Date().getTime();
    
    // Função para formatar números com dois dígitos
    function formatNumber(num) {
        return num < 10 ? '0' + num : num;
    }
    
    // Função para atualizar a contagem regressiva
    function updateCountdown() {
        if (isPaused) return;
        
        const now = new Date().getTime();
        const distance = countdownDate - now;
        remainingTime = distance;
        
        // Cálculos para dias, horas, minutos e segundos
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Atualizar elementos DOM
        if (daysEl) daysEl.textContent = formatNumber(days);
        if (hoursEl) hoursEl.textContent = formatNumber(hours);
        if (minutesEl) minutesEl.textContent = formatNumber(minutes);
        if (secondsEl) secondsEl.textContent = formatNumber(seconds);
        
        // Se a contagem regressiva acabou
        if (distance < 0) {
            clearInterval(countdownInterval);
            if (daysEl) daysEl.textContent = '00';
            if (hoursEl) hoursEl.textContent = '00';
            if (minutesEl) minutesEl.textContent = '00';
            if (secondsEl) secondsEl.textContent = '00';
            
            // Mostrar mensagem especial
            const countdownMessage = document.querySelector('.countdown-message');
            if (countdownMessage) {
                countdownMessage.textContent = "O evento está acontecendo agora! 🎉";
                countdownMessage.style.color = "#f1c40f";
                countdownMessage.style.fontSize = "1.8rem";
            }
        }
    }
    
    // Iniciar contagem regressiva
    function startCountdown() {
        if (countdownInterval) clearInterval(countdownInterval);
        countdownInterval = setInterval(updateCountdown, 1000);
        updateCountdown(); // Chamar imediatamente para evitar atraso inicial
    }
    
    // Pausar contagem regressiva
    if (pauseBtn) {
        pauseBtn.addEventListener('click', function() {
            isPaused = true;
            this.style.opacity = '0.5';
            if (resumeBtn) resumeBtn.style.opacity = '1';
        });
    }
    
    // Continuar contagem regressiva
    if (resumeBtn) {
        resumeBtn.addEventListener('click', function() {
            isPaused = false;
            this.style.opacity = '0.5';
            if (pauseBtn) pauseBtn.style.opacity = '1';
        });
    }
    
    // Reiniciar contagem regressiva
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            clearInterval(countdownInterval);
            isPaused = false;
            
            // Usar a data original ou uma nova data para teste
            // Para demonstração, vamos adicionar 7 dias à data atual
            const newDate = new Date();
            newDate.setDate(newDate.getDate() + 7);
            
            // Atualizar a data da contagem regressiva
            // countdownDate = newDate.getTime();
            remainingTime = countdownDate - new Date().getTime();
            
            // Reativar botões
            if (pauseBtn) pauseBtn.style.opacity = '1';
            if (resumeBtn) resumeBtn.style.opacity = '1';
            
            // Reiniciar contagem
            startCountdown();
            
            // Mostrar mensagem
            const countdownMessage = document.querySelector('.countdown-message');
            if (countdownMessage) {
                countdownMessage.textContent = "Contagem reiniciada! Não perca este momento especial!";
                countdownMessage.style.color = "#f1c40f";
                
                // Voltar ao normal após 3 segundos
                setTimeout(() => {
                    countdownMessage.textContent = "Não perca este momento especial!";
                    countdownMessage.style.color = "";
                }, 3000);
            }
        });
    }
    
    // Formulário de confirmação
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envio do formulário
            const name = document.getElementById('name').value;
            const guests = document.getElementById('guests').value;
            
            // Mostrar mensagem de sucesso
            alert(`Obrigado, ${name}! Sua presença foi confirmada para o evento. ${guests > 0 ? `Você levará ${guests} acompanhante(s).` : ''} Em breve você receberá um e-mail de confirmação.`);
            
            // Limpar formulário
            this.reset();
            
            // Adicionar efeito visual de confirmação
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-check"></i> Confirmado!';
            submitBtn.style.backgroundColor = '#27ae60';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.backgroundColor = '';
            }, 3000);
        });
    }
    
    // Efeito de animação ao rolar a página
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate__animated', 'animate__fadeInUp');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    document.querySelectorAll('.detail-card, .feature, .gallery-item').forEach(el => {
        observer.observe(el);
    });
    
    // Iniciar contagem regressiva
    startCountdown();
});