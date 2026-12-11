// --- CARGA INICIAL ---
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('fade-out');
        setTimeout(() => { preloader.style.display = 'none'; }, 800);
    }
    generateHearts();
    preloadGalleryImagesInit();
});

function generateHearts() {
    const heartsContainer = document.querySelector('.hearts-container');
    if (!heartsContainer) return;
    const heartEmojis = ['❤️', '💖', '✨', '🥰', '💕'];
    const numHearts = 30; // Reducido ligeramente para mayor rendimiento en móviles
    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-emoji');
        heart.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDuration = `${Math.random() * 8 + 7}s`;
        heart.style.animationDelay = `${Math.random() * 10}s`;
        heart.style.fontSize = `${Math.random() * 15 + 18}px`;
        heartsContainer.appendChild(heart);
    }
}

// --- REPRODUCTOR ---
const audio = document.getElementById('background-music');
const prevSongButton = document.getElementById('prev-song-button');
const nextSongButton = document.getElementById('next-song-button');
const playPauseButton = document.getElementById('play-pause-button');
const volumeSlider = document.getElementById('volume-slider');
const songNameDisplay = document.getElementById('song-name');
const songFiles = ['audio/Those_Eyes.mp3', 'audio/cancion_para_nicol.mp3', 'audio/Sebastian_Yatra_-_Cristina.mp3', 'audio/Por Amarte Así.mp3', 'audio/Ruth B. - Dandelions.mp3', 'audio/Sebastián Yatra - No hay nadie más.mp3'];
const songDisplayNames = ["Those Eyes", "Canción para Nicol", "Cristina - Sebastián Yatra", "Por Amarte Así - Cristian Castro", "Dandelions - Ruth B.", "No Hay Nadie Más - Sebastián Yatra"];
let currentSongIndex = 0;
let musicStarted = false;

function loadSong(songIndex) {
    if (!audio) return;
    audio.src = songFiles[songIndex];
    if (songNameDisplay) songNameDisplay.innerText = `Sonando: ${songDisplayNames[songIndex]}`;
    audio.play().catch(e => console.log("Audio autoplay bloqueado o archivo no encontrado"));
}
function playPauseSong() { if (audio && audio.paused) audio.play(); else if (audio) audio.pause(); }
function nextSong() { currentSongIndex = (currentSongIndex + 1) % songFiles.length; loadSong(currentSongIndex); }
function prevSong() { currentSongIndex = (currentSongIndex - 1 + songFiles.length) % songFiles.length; loadSong(currentSongIndex); }

if (prevSongButton) prevSongButton.addEventListener('click', prevSong);
if (nextSongButton) nextSongButton.addEventListener('click', nextSong);
if (playPauseButton) playPauseButton.addEventListener('click', playPauseSong);
if (audio) {
    audio.addEventListener('ended', nextSong);
    audio.onplay = () => { if(playPauseButton) playPauseButton.innerText = "⏸️ Pausa"; };
    audio.onpause = () => { if(playPauseButton) playPauseButton.innerText = "▶️ Play"; };
}
if (volumeSlider && audio) volumeSlider.addEventListener('input', (e) => audio.volume = e.target.value);

// --- MENSAJES ROTATIVOS ---
const messageElement = document.getElementById('message');
const messageButton = document.getElementById('message-button');
const messages = ["😊 Eres la razón por la que mis días son más bonitos. 😊", "💖 Contigo, cada momento es un recuerdo inolvidable. 💖 ", "💕 No solo estás en mi mente, vives en mi corazón.💕", " 🥰 Me enamoro de ti un poquito más cada día. 🥰", "😘 Eres lo mejor que me ha pasado. 😘"];
let currentMessageIndex = -1;
let isFirstClick = true;
let messageTimer = null;

function showNextMessage() {
    if (messageTimer) clearTimeout(messageTimer);
    if (!messageElement) return;
    messageElement.classList.add('slide-out');
    setTimeout(() => {
        let newIndex;
        do { newIndex = Math.floor(Math.random() * messages.length); } while (newIndex === currentMessageIndex);
        currentMessageIndex = newIndex;
        messageElement.innerText = messages[currentMessageIndex];
        messageElement.classList.remove('slide-out');
        messageTimer = setTimeout(showNextMessage, 6000);
    }, 800);
}

if (messageButton) {
    messageButton.addEventListener('click', () => {
        if (!musicStarted) { 
            loadSong(currentSongIndex); 
            musicStarted = true; 
            document.querySelectorAll('.music-button, .volume-control').forEach(el => el.classList.add('visible')); 
        }
        if (isFirstClick) { messageButton.innerHTML = "Siguiente mensaje 💕"; isFirstClick = false; }
        showNextMessage();
    });
}

// --- CONTADORES PRECISOS ---
const startDateLucky = new Date('2023-01-27T00:00:00');
const startDateCouple = new Date('2026-02-11T19:00:00');

function calculateTimeDiff(startDate, elementId) {
    const targetElement = document.getElementById(elementId);
    if (!targetElement) return;
    
    const now = new Date();
    const nowSecs = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const startSecs = startDate.getHours() * 3600 + startDate.getMinutes() * 60 + startDate.getSeconds();

    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();

    if (nowSecs < startSecs) days--;
    if (days < 0) { months--; const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0); days += prevMonth.getDate(); }
    if (months < 0) { years--; months += 12; }

    const diffMs = now - startDate;
    const h = Math.floor((diffMs / 3600000) % 24);
    const m = Math.floor((diffMs / 60000) % 60);
    const s = Math.floor((diffMs / 1000) % 60);

    targetElement.innerHTML = `${years > 0 ? `<strong>${years}</strong> años, ` : ''}<strong>${months}</strong> meses, <strong>${days}</strong> días, <strong>${h}</strong>h, <strong>${m}</strong>m y <strong>${s}</strong>s`;
}

setInterval(() => { calculateTimeDiff(startDateLucky, 'countdown'); calculateTimeDiff(startDateCouple, 'countdown-pareja'); }, 1000);

// --- LÓGICA DE CARTAS (TYPING) Y VARIABLES GLOBALES ---
const letterAudio = document.getElementById('letter-music');
const galleryAudio = document.getElementById('gallery-music');
let mainMusicPlaying = false;

let typingInterval;
let currentTypingElement = null;
let currentTypingContent = "";
let currentSkipButton = null;

const anniversaryPlaylist = [
    "Música_aniversario/Punaladas.mp3", 
    "Música_aniversario/I_Wouldn't_Mind_by_He_Is_We.mp3", 
    "Música_aniversario/Magia.mp3"
];
let currentAnniversaryIdx = 0;
let isAnniversaryActive = false;
let currentPageIdx = 0;

// --- GALERÍA AUTO ---
const galleryModal = document.getElementById('gallery-modal');
const galleryImage = document.getElementById('gallery-image');
const images = Array.from({length: 28}, (_, i) => `Fotos_juntos/Foto${i+1}.jpg`);
let currentImgIdx = 0;
let galInterval;
let fullGalleryLoaded = false;

function preloadGalleryImagesInit() {
    for(let i=0; i<3 && i<images.length; i++) {
        const img = new Image();
        img.src = images[i];
    }
}
function preloadRemainingGalleryImages() {
    if(fullGalleryLoaded) return;
    for(let i=3; i<images.length; i++) {
        const img = new Image();
        img.src = images[i];
    }
    fullGalleryLoaded = true;
}

function showImg(idx) {
    if (!galleryImage) return;
    if (idx >= images.length) idx = 0; if (idx < 0) idx = images.length - 1;
    currentImgIdx = idx;
    galleryImage.style.opacity = '0';
    setTimeout(() => { 
        galleryImage.src = images[currentImgIdx]; 
        galleryImage.style.opacity = '1'; 
    }, 400);
}

const galleryBtn = document.getElementById('gallery-button');
if (galleryBtn) {
    galleryBtn.addEventListener('click', () => {
        preloadRemainingGalleryImages();
        if (audio && !audio.paused) { mainMusicPlaying = true; audio.pause(); }
        if (galleryAudio) { galleryAudio.currentTime = 0; galleryAudio.play().catch(e => console.log(e)); }
        showImg(currentImgIdx);
        document.body.classList.add('modal-open');
        if (galleryModal) galleryModal.classList.add('visible');
        galInterval = setInterval(() => showImg(currentImgIdx + 1), 4000);
    });
}

const closeGalleryBtn = document.querySelector('#gallery-modal .close-button');
if (closeGalleryBtn) {
    closeGalleryBtn.addEventListener('click', () => {
        if (galleryModal) galleryModal.classList.remove('visible');
        document.body.classList.remove('modal-open');
        clearInterval(galInterval);
        if (galleryAudio) galleryAudio.pause();
        if (mainMusicPlaying && audio) { audio.play(); mainMusicPlaying = false; }
    });
}

const prevBtnGal = document.querySelector('.prev');
if (prevBtnGal) {
    prevBtnGal.addEventListener('click', () => {
        clearInterval(galInterval); 
        showImg(currentImgIdx - 1);
        galInterval = setInterval(() => showImg(currentImgIdx + 1), 4000);
    });
}
const nextBtnGal = document.querySelector('.next');
if (nextBtnGal) {
    nextBtnGal.addEventListener('click', () => {
        clearInterval(galInterval);
        showImg(currentImgIdx + 1);
        galInterval = setInterval(() => showImg(currentImgIdx + 1), 4000);
    });
}

function typeWriter(element, htmlContent, container, isAnniversary = false) {
    if (!element) return;
    element.innerHTML = "";
    let i = 0;
    clearInterval(typingInterval);
    
    currentTypingElement = element;
    currentTypingContent = htmlContent;
    currentSkipButton = document.getElementById(isAnniversary ? 'skip-anniversary-btn' : 'skip-typing-button');
    
    if (currentSkipButton) currentSkipButton.style.display = 'inline-block';

    // Reiniciar scroll al principio de la página al empezar a escribir
    if (container) container.scrollTop = 0;

    typingInterval = setInterval(() => {
        if (i < htmlContent.length) {
            if (htmlContent.charAt(i) === "<") i = htmlContent.indexOf(">", i) + 1;
            else if (htmlContent.charAt(i) === "&") i = htmlContent.indexOf(";", i) + 1;
            else i++;
            
            if(i <= 0 || i > htmlContent.length) { i = htmlContent.length; } 

            element.innerHTML = htmlContent.slice(0, i) + '<span class="typing-cursor"></span>';
            // Scroll suave solo cuando sea estrictamente necesario para evitar saltos en móviles
            if (container && container.scrollHeight - container.scrollTop <= container.clientHeight + 150) {
                container.scrollTop = container.scrollHeight;
            }
        } else {
            element.innerHTML = htmlContent;
            clearInterval(typingInterval);
            if (currentSkipButton) currentSkipButton.style.display = 'none';
        }
    }, 57); 
}

function skipTyping() {
    if (currentTypingElement && currentTypingContent) {
        clearInterval(typingInterval);
        currentTypingElement.innerHTML = currentTypingContent;
        if (currentSkipButton) currentSkipButton.style.display = 'none';
    }
}
const skipBtn = document.getElementById('skip-typing-button');
if (skipBtn) skipBtn.addEventListener('click', skipTyping);
const skipAnniBtn = document.getElementById('skip-anniversary-btn');
if (skipAnniBtn) skipAnniBtn.addEventListener('click', skipTyping);

function updateLetterPage() {
    const pages = document.querySelectorAll('#letter-modal .letter-page');
    const title = document.getElementById('modal-title');
    const prevBtn = document.getElementById('prev-page');
    const nextBtn = document.getElementById('next-page');
    const container = document.getElementById('letter-text');

    if (!pages.length) return;

    pages.forEach((p, idx) => p.classList.toggle('active', idx === currentPageIdx));
    
    if (title) {
        if(currentPageIdx === 0) title.innerText = "Unas Palabras Solo Para Ti...";
        else if(currentPageIdx === 1) title.innerText = "Nuestro Primer Mes ❤️";
        else if(currentPageIdx === 2) title.innerText = "Dos Meses de Amor 💞";
        else if(currentPageIdx === 3) title.innerText = "Tres Meses Juntos ✨";
        else if(currentPageIdx === 4) title.innerText = "Cuatro Meses de Felicidad 💖";
        else if(currentPageIdx === 5) title.innerText = "Cinco Meses Juntitos 💖";
        else if(currentPageIdx === 6) title.innerText = "Seis Meses Inolvidables 💍";
        else if(currentPageIdx === 7) title.innerText = "Siete Meses de Magia ✨";
        else if(currentPageIdx === 8) title.innerText = "Ocho Meses Contigo 💖";
        else if(currentPageIdx === 9) title.innerText = "Nueve Meses de Amor 💍";
    }

    if (prevBtn) prevBtn.style.display = (currentPageIdx === 0) ? 'none' : 'inline-block';
    if (nextBtn) nextBtn.style.display = (currentPageIdx === pages.length - 1) ? 'none' : 'inline-block';

    const activePage = pages[currentPageIdx];
    const originalHTML = activePage.getAttribute('data-original') || activePage.innerHTML;
    if (!activePage.getAttribute('data-original')) activePage.setAttribute('data-original', originalHTML);
    
    typeWriter(activePage, originalHTML, container, false);
}

const letterBtn = document.getElementById('letter-button');
if (letterBtn) {
    letterBtn.addEventListener('click', () => {
        if (audio && !audio.paused) { mainMusicPlaying = true; audio.pause(); }
        currentPageIdx = 0;
        isAnniversaryActive = false;
        document.body.classList.add('modal-open');
        const modal = document.getElementById('letter-modal');
        if (modal) modal.classList.add('visible');
        if (letterAudio) {
            letterAudio.src = 'canciones-carta/A_Thousand_Years.mp3';
            letterAudio.loop = true;
            letterAudio.play().catch(e => console.log(e));
        }
        updateLetterPage();
    });
}

const anniBtn = document.getElementById('anniversary-button');
if (anniBtn) {
    anniBtn.addEventListener('click', () => {
        if (audio && !audio.paused) { mainMusicPlaying = true; audio.pause(); }
        isAnniversaryActive = true;
        currentAnniversaryIdx = 0;
        const modal = document.getElementById('anniversary-modal');
        const container = document.getElementById('anniversary-text');
        
        if (modal) {
            document.body.classList.add('modal-open');
            modal.classList.add('visible');
            const page = modal.querySelector('.anniversary-page');
            
            if (letterAudio) {
                letterAudio.src = anniversaryPlaylist[0];
                letterAudio.loop = false;
                letterAudio.play().catch(e => console.log(e));
            }
            
            if (page) {
                const originalHTML = page.getAttribute('data-original') || page.innerHTML;
                if (!page.getAttribute('data-original')) page.setAttribute('data-original', originalHTML);
                setTimeout(() => typeWriter(page, originalHTML, container, true), 600);
            }
        }
    });
}

const nextPageBtn = document.getElementById('next-page');
if (nextPageBtn) {
    nextPageBtn.addEventListener('click', () => { 
        const pagesCount = document.querySelectorAll('#letter-modal .letter-page').length;
        if(currentPageIdx < pagesCount - 1) { currentPageIdx++; updateLetterPage(); }
    });
}

const prevPageBtn = document.getElementById('prev-page');
if (prevPageBtn) {
    prevPageBtn.addEventListener('click', () => { 
        if(currentPageIdx > 0) { currentPageIdx--; updateLetterPage(); }
    });
}

function closeAllLetters() {
    clearInterval(typingInterval);
    if (currentSkipButton) currentSkipButton.style.display = 'none';
    document.querySelectorAll('.modal').forEach(m => {
        if(m.id !== 'gallery-modal') m.classList.remove('visible');
    });
    document.body.classList.remove('modal-open');
    if (letterAudio) letterAudio.pause();
    isAnniversaryActive = false;
    if (mainMusicPlaying && audio) { audio.play(); mainMusicPlaying = false; }
}

document.querySelectorAll('.close-letter-button').forEach(btn => btn.addEventListener('click', closeAllLetters));

if (letterAudio) {
    letterAudio.addEventListener('ended', () => {
        if (isAnniversaryActive) {
            currentAnniversaryIdx = (currentAnniversaryIdx + 1) % anniversaryPlaylist.length;
            letterAudio.src = anniversaryPlaylist[currentAnniversaryIdx];
            letterAudio.play().catch(e=>console.log(e));
        }
    });
}

// --- EFECTO CLIC OPTIMIZADO ---
let lastClickTime = 0;
document.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'BUTTON') {
        const now = Date.now();
        if (now - lastClickTime < 300) return; 
        lastClickTime = now;

        const heartEmojis = ['❤️', '💖', '✨', '🥰', '💕', '💗', '🌸'];
        const amount = 12; // Ajustado para optimizar rendimiento móvil
        for (let i = 0; i < amount; i++) {
            const h = document.createElement('div');
            h.className = 'click-heart';
            h.innerText = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            h.style.left = e.pageX + 'px';
            h.style.top = e.pageY + 'px';
            const xMove = (Math.random() - 0.5) * 250; 
            const yMove = (Math.random() - 0.7) * 250; 
            const rotation = Math.random() * 360;
            const size = Math.random() * 12 + 14;
            h.style.setProperty('--x-move', `${xMove}px`);
            h.style.setProperty('--y-move', `${yMove}px`);
            h.style.setProperty('--rotation', `${rotation}deg`);
            h.style.fontSize = `${size}px`;
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 800);
        }
    }
});
