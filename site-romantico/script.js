let player;

// Carregar API do YouTube
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'bD6ifecX6rs',
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'playlist': 'bD6ifecX6rs'
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
});

document.getElementById('start-btn').addEventListener('click', function() {
    const intro = document.getElementById('intro-screen');
    if (player && player.playVideo) player.playVideo();

    intro.style.opacity = '0';
    setTimeout(() => {
        intro.classList.add('hidden');
        document.getElementById('main-container').classList.remove('hidden');
        createHearts();
    }, 1500);
});

function nextSection(nextId) {
    const activeSection = document.querySelector('section.active');
    const nextSection = document.getElementById(nextId);
    
    if (!activeSection || !nextSection) return;

    activeSection.style.opacity = '0';
    setTimeout(() => {
        activeSection.classList.remove('active');
        activeSection.classList.add('hidden');
        
        nextSection.classList.remove('hidden');
        setTimeout(() => {
            nextSection.classList.add('active');
            nextSection.style.opacity = '1';
            if (nextId === 'gallery-section') {
                startPhotoSlideshow();
            } else if (nextId === 'animation-section') {
                startProposalSequence();
            }
        }, 50);
    }, 500);
}

// Lógica da Galeria Automática
const memories = [
    { img: 'fotos/foto1.jpg', text: 'Onde nosso amor deu os primeiros passos...' },
    { img: 'fotos/foto2.jpg', text: 'Cada sorriso seu é o meu porto seguro.' },
    { img: 'fotos/foto3.jpg', text: 'Ao seu lado, a vida é um sonho real.' }
];

let currentMemory = 0;

function startPhotoSlideshow() {
    showMemory(0);
}

function showMemory(index) {
    const polaroid = document.getElementById('active-polaroid');
    const img = document.getElementById('gallery-img');
    const textElem = document.getElementById('gallery-text');
    
    // Fade Out
    polaroid.classList.remove('fade-in-photo');
    polaroid.classList.add('fade-out-photo');
    
    setTimeout(() => {
        img.src = memories[index].img;
        textElem.innerHTML = "";
        
        // Fade In
        polaroid.classList.remove('fade-out-photo');
        polaroid.classList.add('fade-in-photo');
        
        // Iniciar Typewriter para a legenda
        setTimeout(() => {
            typeWriterEffect(memories[index].text, 'gallery-text', 80, () => {
                // Após terminar de digitar, esperar 2 segundos e trocar
                if (index < memories.length - 1) {
                    setTimeout(() => showMemory(index + 1), 2000);
                } else {
                    // Fim da galeria, mostrar botão para o vídeo
                    document.getElementById('proceed-to-animation').classList.remove('hidden');
                }
            });
        }, 800);
    }, 800);
}

function typeWriterEffect(text, elementId, speed, callback) {
    let i = 0;
    const elem = document.getElementById(elementId);
    function type() {
        if (i < text.length) {
            elem.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }
    type();
}

function startProposalSequence() {
    const video = document.getElementById('couple-video');
    if (video) {
        video.play().catch(e => console.log("Vídeo aguardando"));
        setTimeout(() => {
            document.getElementById('final-question').classList.remove('hidden');
            typeWriterEffect("Nicolly, você aceita ser a minha única e eterna companheira?", "proposal-text-type", 100, () => {
                document.getElementById('final-btns').classList.remove('hidden');
            });
        }, 5000);
    }
}

function createHearts() {
    const container = document.getElementById('hearts-container');
    const heartSymbols = ['❤️', '💖', '✨', '🌹'];
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }, 450);
}

function initParticles() {
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 60, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#d4af37" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.4, "random": true },
            "size": { "value": 2, "random": true },
            "move": { "enable": true, "speed": 1, "direction": "none", "random": true, "out_mode": "out" }
        },
        "retina_detect": true
    });
}

// Botão Sim
document.getElementById('yes-btn').addEventListener('click', function() {
    document.querySelector('#animation-section .glass-card').innerHTML = `
        <h2 class="title-glow">Para Sempre!</h2>
        <p class="poem-line">Você acaba de me tornar a pessoa mais feliz do universo.</p>
        <p class="poem-line">Eu te amo, Nicolly. ❤️</p>
    `;
    confettiEffect();
});

// Botão Não (Fugitivo)
const noBtn = document.getElementById('no-btn');
function moveNoButton() {
    const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
    const y = Math.random() * (window.innerHeight - noBtn.clientHeight);
    noBtn.style.position = 'fixed';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
}
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); moveNoButton(); });

function confettiEffect() {
    for(let i=0; i<100; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            heart.style.left = '50vw';
            heart.style.top = '50vh';
            heart.style.animation = `heartFall ${Math.random() * 2 + 1}s reverse forwards`;
            heart.style.color = i % 2 === 0 ? '#ff2d55' : '#d4af37';
            document.body.appendChild(heart);
        }, i * 20);
    }
}
