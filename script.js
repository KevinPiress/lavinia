// Função para mostrar a surpresa
function showSurprise() {
    const modal = document.getElementById('surpriseModal');
    modal.style.display = 'block';
    
    // Adicionar efeito de confete
    createConfetti();
    
    // Tocar som de coração (se disponível)
    playHeartSound();
    
    // Animar o botão
    const button = document.querySelector('.love-button');
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
}

// Função para fechar a surpresa
function closeSurprise() {
    const modal = document.getElementById('surpriseModal');
    modal.style.display = 'none';
}

// Criar efeito de confete
function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#f8b500', '#ff9ff3', '#54a0ff'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            createConfettiPiece(colors[Math.floor(Math.random() * colors.length)]);
        }, i * 20);
    }
}

function createConfettiPiece(color) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = color;
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.borderRadius = '50%';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '9999';
    
    document.body.appendChild(confetti);
    
    // Animação de queda
    const animation = confetti.animate([
        { 
            transform: 'translateY(0px) rotate(0deg)',
            opacity: 1
        },
        { 
            transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`,
            opacity: 0
        }
    ], {
        duration: 3000 + Math.random() * 2000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    animation.onfinish = () => {
        confetti.remove();
    };
}

// Simular som de coração (vibração no mobile)
function playHeartSound() {
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100, 50, 200]);
    }
}

// Efeito de digitação para o título
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Criar mais corações quando clicar na tela
document.addEventListener('click', function(e) {
    if (e.target.closest('.love-button') || e.target.closest('.surprise-modal')) {
        return;
    }
    
    createFloatingHeart(e.clientX, e.clientY);
});

function createFloatingHeart(x, y) {
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '20px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '1000';
    heart.style.animation = 'floatUp 2s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 2000);
}

// Adicionar animação CSS para corações flutuantes
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            transform: translateY(0px) scale(0);
            opacity: 1;
        }
        50% {
            transform: translateY(-50px) scale(1.2);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Efeito parallax suave para as estrelas
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const stars = document.querySelectorAll('.stars, .stars2, .stars3');
    
    stars.forEach((star, index) => {
        const speed = 0.5 + (index * 0.2);
        star.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Efeito de hover nos corações
document.addEventListener('DOMContentLoaded', function() {
    const hearts = document.querySelectorAll('.heart');
    
    hearts.forEach(heart => {
        heart.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(45deg) scale(1.5)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        heart.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(45deg) scale(1)';
        });
    });
});

// Efeito de brilho no título
function addGlowEffect() {
    const title = document.querySelector('.title');
    setInterval(() => {
        title.style.textShadow = `
            0 0 10px rgba(214, 51, 132, 0.8),
            0 0 20px rgba(214, 51, 132, 0.6),
            0 0 30px rgba(214, 51, 132, 0.4)
        `;
        
        setTimeout(() => {
            title.style.textShadow = '2px 2px 4px rgba(0, 0, 0, 0.1)';
        }, 1000);
    }, 3000);
}

// Inicializar efeitos quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    // Iniciar efeito de brilho
    addGlowEffect();
    
    // Adicionar efeito de entrada suave para todos os elementos
    const elements = document.querySelectorAll('.message-box, .heart, .particle');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Criar corações extras ocasionalmente
    setInterval(() => {
        if (Math.random() < 0.3) {
            createRandomHeart();
        }
    }, 5000);
});

function createRandomHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.top = '100vh';
    heart.style.fontSize = '15px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '100';
    heart.style.animation = 'floatUp 4s ease-out forwards';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 4000);
}

// Efeito de cursor personalizado
document.addEventListener('mousemove', function(e) {
    const cursor = document.querySelector('.custom-cursor') || createCustomCursor();
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

function createCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.innerHTML = '💖';
    cursor.style.position = 'fixed';
    cursor.style.fontSize = '20px';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    cursor.style.transition = 'transform 0.1s ease';
    document.body.appendChild(cursor);
    return cursor;
}

// Fechar modal clicando fora dele
window.addEventListener('click', function(e) {
    const modal = document.getElementById('surpriseModal');
    if (e.target === modal) {
        closeSurprise();
    }
});

// Adicionar efeito de shake no botão quando hover
document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.love-button');
    
    button.addEventListener('mouseenter', function() {
        this.style.animation = 'shake 0.5s ease-in-out';
    });
    
    button.addEventListener('animationend', function() {
        this.style.animation = '';
    });
});

// Adicionar animação de shake
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);
