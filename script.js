// Correct Passcode
const CORRECT_PASSCODE = "1211";
let enteredPasscode = "";

// Music Player Helper
function playMelody() {
    const music = document.getElementById('bgMusic');
    if (music) {
        music.volume = 0.5;
        music.play().catch(err => console.log("Waiting for user tap to play music:", err));
    }
}

// Passcode Keypad Handler
function pressKey(val, event) {
    if (event) createHeartBurst(event.clientX, event.clientY);
    document.getElementById('errorMsg').classList.remove('show');

    if (enteredPasscode.length < 4) {
        enteredPasscode += val;
        updateDots();
    }
}

function updateDots() {
    for (let i = 0; i < 4; i++) {
        const dot = document.getElementById(`dot${i}`);
        if (i < enteredPasscode.length) {
            dot.classList.add('filled');
        } else {
            dot.classList.remove('filled');
        }
    }
}

function submitPasscode(event) {
    if (event) createHeartBurst(event.clientX, event.clientY);
    
    if (enteredPasscode === CORRECT_PASSCODE) {
        playMelody();
        showScreen(1, event);
    } else {
        const screen0 = document.getElementById('screen0');
        const errorMsg = document.getElementById('errorMsg');
        
        screen0.classList.add('shake');
        errorMsg.classList.add('show');
        
        enteredPasscode = "";
        updateDots();

        setTimeout(() => screen0.classList.remove('shake'), 400);
    }
}

// Bursting Birthday Particles
function createHeartBurst(x, y) {
    const emojis = ['🎂', '🎁', '✨', '🎈', '💖', '🧸', '🌸', '🥳', '🎉'];
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'heart-particle';
        particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        const angle = (Math.PI * 2 / 15) * i;
        const velocity = 70 + Math.random() * 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}

// Navigation
function showScreen(num, event) {
    if (event) createHeartBurst(event.clientX, event.clientY);
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(`screen${num}`).classList.add('active');
}

// Cuteness & Birthday Love Meter
function runMeter(event) {
    if (event) createHeartBurst(event.clientX, event.clientY);
    showScreen(2);
    let val = 0;
    const numElem = document.getElementById('percentNum');
    const fillElem = document.getElementById('progressFill');

    const timer = setInterval(() => {
        val++;
        numElem.innerText = `${val}%`;
        fillElem.style.width = `${Math.min(val, 100)}%`;

        if (val >= 109) {
            clearInterval(timer);
            setTimeout(() => showScreen(3), 1000);
        }
    }, 30);
}

function revealCard(el, text, event) {
    if (event) createHeartBurst(event.clientX, event.clientY);
    el.innerText = text;
    el.classList.add('revealed');
}

// Photo Stack Setup
const photoData = [
    { url: 'images/photo1.jpg', caption: 'Happy Birthday Dolly! 🎂' },
    { url: 'images/photo2.jpg', caption: 'Best Memories Together 💖' },
    { url: 'images/photo3.jpg', caption: 'Always Stay Smiling ✨' }
];

function createPhotoStack() {
    const deck = document.getElementById('photoDeck');
    photoData.forEach((data, i) => {
        const card = document.createElement('div');
        card.className = 'photo-card';
        card.style.zIndex = photoData.length - i;
        card.style.transform = `scale(${1 - i * 0.04}) translateY(${i * 8}px)`;

        card.innerHTML = `
            <img src="${data.url}" alt="Memory" onerror="this.src='https://via.placeholder.com/250x300/f3a7d3/ffffff?text=Add+Photo+In+Folder'">
            <div class="caption">${data.caption}</div>
        `;

        card.onclick = (e) => {
            createHeartBurst(e.clientX, e.clientY);
            card.style.transform = 'translateX(220px) rotate(25deg)';
            card.style.opacity = '0';
            setTimeout(() => {
                deck.appendChild(card);
                card.style.opacity = '1';
                refreshDeck();
            }, 400);
        };

        deck.appendChild(card);
    });
}

function refreshDeck() {
    const cards = document.querySelectorAll('.photo-card');
    cards.forEach((card, i) => {
        card.style.zIndex = cards.length - i;
        card.style.transform = `scale(${1 - i * 0.04}) translateY(${i * 8}px)`;
    });
}

// Heartfelt Birthday Message Typewriter Effect for Dolly
const birthdayMessage = "Happy Birthday to my favorite person ever, Dolly! 🎂💖\n\nLife genuinely feels so much better with you in it. Thank you for being my safe place, my chaos partner, and the sweetest person I know.\n\nI hope this year brings you all the happiness and love you give to everyone around you. Forever my love...! Love uhh Nanna❤️✨";

function openLetter(event) {
    if (event) createHeartBurst(event.clientX, event.clientY);
    document.getElementById('envelopeTouch').style.display = 'none';
    
    const letterCard = document.getElementById('letterCard');
    letterCard.style.display = 'block';

    let charIndex = 0;
    const typedElem = document.getElementById('typedLetter');
    typedElem.innerHTML = "";

    const typeInterval = setInterval(() => {
        if (birthdayMessage[charIndex] === '\n') {
            typedElem.innerHTML += '<br><br>';
        } else {
            typedElem.innerHTML += birthdayMessage[charIndex];
        }
        charIndex++;

        if (charIndex >= birthdayMessage.length) {
            clearInterval(typeInterval);
            setTimeout(() => {
                document.querySelector('.letter-footer').classList.add('show');
            }, 500);
        }
    }, 40);
}

// Background Floating Items
function generateFloatingHearts() {
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'floating-hearts';
    document.body.appendChild(heartsContainer);

    const heartEmojis = ['💖', '🎂', '✨', '🎈', '💜', '🥺', '🎉', '💕', '⭐', '🧸'];
    for (let i = 0; i < 24; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 8}s`;
        heart.style.fontSize = `${16 + Math.random() * 18}px`;
        heartsContainer.appendChild(heart);
    }
}

// Initialize
createPhotoStack();
generateFloatingHearts();