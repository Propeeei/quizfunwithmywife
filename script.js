// === ELEMEN DOM ===
const homepage = document.getElementById('homepage');
const quizPage = document.getElementById('quiz-page');
const characterSelectionContainer = document.getElementById('character-selection');
const popupOverlay = document.getElementById('popup-overlay');
const popupText = document.getElementById('popup-text');
const popupButtons = document.getElementById('popup-buttons');
const questionTextElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const quizContainer = document.querySelector('.quiz-container');
const resultContainer = document.getElementById('result-container');
const scoreText = document.getElementById('score-text');
const scoreMessage = document.getElementById('score-message');
const playAgainButton = document.getElementById('play-again-btn');
const particleContainer = document.getElementById('interactive-particles');
const selectedCharacterResult = document.getElementById('selected-character-result');
const hintArea = document.getElementById('hint-area');
const askMeButton = document.getElementById('ask-me-btn');
const clueBox = document.getElementById('clue-box');

// Elemen Pac-Man Progress Bar
const pacman = document.querySelector('.pacman');
const progressFill = document.querySelector('.progress');
const progressText = document.querySelector('.progress-text');

// === ELEMEN AUDIO ===
const homeSound = document.getElementById('home-sound');
const quizSound = document.getElementById('quiz-sound');
const clickSound = document.getElementById('click-sound');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');

// === ELEMEN STIKER FEEDBACK ===
const feedbackBenar1 = document.getElementById('feedback-benar1');
const feedbackBenar2 = document.getElementById('feedback-benar2');
const feedbackSalah1 = document.getElementById('feedback-salah1');
const feedbackSalah2 = document.getElementById('feedback-salah2');
const allFeedbackStickers = document.querySelectorAll('.sticker-feedback');


// === DATA ===
const characters = [
    { id: 1, name: "Benar", img: "assets/istriku.png", correct: true, message: "haiii sayangg siap untuk quiznyaa? ❤️" },
    { id: 2, name: "Salah 1", img: "assets/bunda.png", correct: false, message: "kamuu istrikuu sayangg, yang kamu pilihh bundakuu (mertuaku)" },
    { id: 3, name: "Salah 2", img: "assets/ayah.png", correct: false, message: "inii mertuakuu jugaa, ayahhkuu kelak" },
    { id: 4, name: "Salah 3", img: "assets/adik.png", correct: false, message: "ini adik iparku nantii, kamuu itu istrikuu sayangg (pilih kamuu sendiri)" }
];
const daftarSoal = [
    { soal: "Berapa Tanggal Jadian Kita", clue: "Bulan penuh cinta, sebelum Hari Valentine...", opsi: [{ text: "12 Februari 2025", correct: true }, { text: "14 Januari 2025", correct: false }, { text: "25 Desember 2024", correct: false }, { text: "1 Maret 2025", correct: false }] },
    { soal: "Makanan Kesukaan Aku (Pasangan Kamu)", clue: "Yang anget, digoreng, dan pakai tepung...", opsi: [{ text: "Durian", correct: false }, { text: "Mendowan", correct: true }, { text: "Tempe", correct: false }, { text: "Sendal", correct: false }] },
    { soal: "Dimana First Proper Date Kita", clue: "Tempatnya banyak ikan-ikan lucu kaya kamu...", opsi: [{ text: "BXSea", correct: false }, { text: "Semesta Art", correct: false }, { text: "Jakarta Aquarium", correct: true }, { text: "Loundry Dongkal", correct: false }] },
    { soal: "Siapa Wanita Tercantik Seduniaa", clue: "Coba liat di kaca deh...", opsi: [{ text: "Raisa Andriana", correct: false }, { text: "Maudy Ayunda", correct: false }, { text: "Chelsea Islan", correct: false }, { text: "Vanessa Zahwa Chakim", correct: true }] },
    { soal: "Lagu Yang Disetel Untuk Aku saat Presentasi", clue: "Penyanyinya cowok, dan judulnya berhubungan dengan terang...", opsi: [{ text: "Tulus, Cahaya", correct: true }, { text: "Nadin Amizah, Bertaut", correct: false }, { text: "Hindia, Secukupnya", correct: false }, { text: "Ardhito Pramono, Bitterlove", correct: false }] },
    { soal: "Di studio apa kita photobooth saat kamu ulang tahun sayang", clue: "Nama studionya kaya nama biskuit...", opsi: [{ text: "Photomatic", correct: false }, { text: "Photokookie", correct: true }, { text: "Selfie Time", correct: false }, { text: "Photo House", correct: false }] },
    { soal: "Menggunakan pakaian apa aku (ur future husband) saat berada di Kebun Raya Bogor", clue: "Warnanya netral dan soft, kaya kopi susu...", opsi: [{ text: "Hitam", correct: false }, { text: "Biru Dongker", correct: false }, { text: "Cream", correct: true }, { text: "Putih", correct: false }] },
    { soal: "Double date bareng siapa kita di Kebun Raya Bogor", clue: "Dia temen deket akuu...", opsi: [{ text: "Rio", correct: false }, { text: "Fariedz", correct: false }, { text: "Darma", correct: false }, { text: "Nanda", correct: true }] },
    { soal: "Who's the best gf in the universe", clue: "Inisialnya VZC...", opsi: [{ text: "Taylor Swift", correct: false }, { text: "Pevita Pearce", correct: false }, { text: "Vanessa Zahwa Chakim", correct: true }, { text: "Gal Gadot", correct: false }] },
    { soal: "I just wanna u know, that I Love Youu so much 🤍", clue: "Jawab aja dari hati kamu yang paling dalem ❤️", opsi: [{ text: "I love you too", correct: true }, { text: "I love youu moree", correct: true }, { text: "I love you the mostest", correct: true }, { text: "I love you too the moon", correct: true }] }
];

// === STATE MANAGEMENT ===
let shuffledQuestions, currentQuestionIndex, score;
let selectedCharacter = null;
let isAudioInitialized = false;
let feedbackTimeout; // Variabel untuk menyimpan timeout stiker

// === FUNGSI AUDIO ===
function playClickSound() {
    if (clickSound && isAudioInitialized) {
        clickSound.currentTime = 0;
        clickSound.play();
    }
}

// Fungsi untuk memulai semua audio setelah interaksi pertama pengguna
function initializeAudio() {
    if (isAudioInitialized) return;
    
    // Set volume awal
    homeSound.volume = 0.4;
    quizSound.volume = 0.25;

    // Coba putar dan langsung jeda untuk "mendaftarkan" audio ke browser
    homeSound.play().catch(() => {});
    homeSound.pause();
    homeSound.currentTime = 0;
    
    isAudioInitialized = true;
    homeSound.play();
}

// === FUNGSI ANIMASI INTERAKTIF HOMEPAGE ===
const NUM_PARTICLES = 30;
let particles = [];

function createParticles() {
    if (!particleContainer) return; 

    for (let i = 0; i < NUM_PARTICLES; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 5 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}vw`;
        particle.style.top = `${Math.random() * 100}vh`;
        particle.dataset.parallax = Math.random() * 0.5 + 0.1;
        particleContainer.appendChild(particle);
        particles.push(particle);
    }
}

function handleMouseMove(e) {
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    const moveX = (clientX - centerX) * -0.01;
    const moveY = (clientY - centerY) * -0.01;

    particles.forEach(p => {
        const parallaxFactor = parseFloat(p.dataset.parallax);
        p.style.transform = `translate(${moveX * parallaxFactor}px, ${moveY * parallaxFactor}px)`;
        p.style.opacity = '1';
    });
}

// === FUNGSI HOMEPAGE & POP-UP ===
function createCharacterCards() {
    characterSelectionContainer.innerHTML = '';
    characters.forEach(char => {
        const card = document.createElement('div');
        card.classList.add('character-card');
        card.innerHTML = `<img src="${char.img}" alt="${char.name}">`;
        card.addEventListener('click', () => handleCharacterSelection(char));
        characterSelectionContainer.appendChild(card);
    });
}

function handleCharacterSelection(character) {
    selectedCharacter = character;
    popupText.innerHTML = character.message;
    popupButtons.innerHTML = ''; 

    if (character.correct) {
        const continueBtn = document.createElement('button');
        continueBtn.textContent = 'Lanjutkan';
        continueBtn.className = 'popup-btn continue';
        continueBtn.onclick = () => {
            closePopup();
            setTimeout(showQuizPage, 300); 
        };
        popupButtons.appendChild(continueBtn);

        const backBtn = document.createElement('button');
        backBtn.textContent = 'Kembali';
        backBtn.className = 'popup-btn back';
        backBtn.onclick = closePopup;
        popupButtons.appendChild(backBtn);
    } else {
        const backBtn = document.createElement('button');
        backBtn.textContent = 'Kembali';
        backBtn.className = 'popup-btn back';
        backBtn.onclick = closePopup;
        popupButtons.appendChild(backBtn);
    }
    showPopup();
}

function showPopup() {
    popupOverlay.classList.remove('hide');
}

function closePopup() {
    popupOverlay.classList.add('hide');
}

function showQuizPage() {
    if (homepage) {
        homepage.removeEventListener('mousemove', handleMouseMove);
    }
    
    if (isAudioInitialized) {
        homeSound.pause();
        quizSound.currentTime = 0;
        quizSound.play();
    }

    homepage.classList.remove('active');
    quizPage.classList.add('active');
    
    setTimeout(startQuiz, 600); 
}

// === FUNGSI KUIS ===
function startQuiz() {
    score = 0;
    currentQuestionIndex = 0;
    shuffledQuestions = daftarSoal.sort(() => Math.random() - 0.5);
    
    resultContainer.classList.add('hide');
    quizContainer.classList.remove('hide');
    resetProgressBar();
    
    setTimeout(setNextQuestion, 100); 
}

function setNextQuestion() {
    resetState();
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion(shuffledQuestions[currentQuestionIndex]);
        updateProgressBar();
    } else {
        progressFill.style.width = '100%';
        pacman.style.left = '100%';
        progressText.textContent = '100%';
        setTimeout(showScore, 500); 
    }
}

function showQuestion(question) {
    questionTextElement.innerText = question.soal;
    
    if (question.clue) {
        hintArea.classList.remove('hide');
        askMeButton.disabled = false;
        askMeButton.onclick = () => {
            clueBox.innerText = question.clue;
            clueBox.classList.remove('hide');
            clueBox.classList.add('visible');
            askMeButton.disabled = true;
        };
    } else {
        hintArea.classList.add('hide');
    }

    question.opsi.forEach(opsi => {
        const button = document.createElement('button');
        button.innerText = opsi.text;
        button.classList.add('btn');
        if (opsi.correct) {
            button.dataset.correct = true;
        }
        button.addEventListener('click', selectAnswer, { once: true });
        answerButtonsElement.appendChild(button);
    });
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    // Acak dan tampilkan stiker
    if (isCorrect) {
        score++;
        if (correctSound && isAudioInitialized) correctSound.play();
        const stickerToShow = Math.random() < 0.5 ? feedbackBenar1 : feedbackBenar2;
        showFeedbackSticker(stickerToShow);
    } else {
        if (wrongSound && isAudioInitialized) wrongSound.play();
        const stickerToShow = Math.random() < 0.5 ? feedbackSalah1 : feedbackSalah2;
        showFeedbackSticker(stickerToShow);
    }

    Array.from(answerButtonsElement.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === "true");
        button.disabled = true;
    });
    
    setTimeout(() => {
        nextButton.classList.remove('hide');
    }, 100); 
}

function showFeedbackSticker(stickerElement) {
    // Hentikan timeout sebelumnya jika ada, untuk mencegah stiker hilang prematur
    clearTimeout(feedbackTimeout);

    // Sembunyikan semua stiker dulu & reset animasi
    allFeedbackStickers.forEach(sticker => {
        sticker.classList.remove('show', 'hide-animation');
        sticker.classList.add('hide');
    });

    // Tampilkan stiker yang dipilih
    stickerElement.classList.remove('hide');
    stickerElement.classList.add('show');

    // Set timeout baru untuk menyembunyikan stiker
    feedbackTimeout = setTimeout(() => {
        stickerElement.classList.remove('show');
        stickerElement.classList.add('hide-animation');
    }, 2500); // Stiker tampil selama 2.5 detik
}

function showScore() {
    quizContainer.classList.add('hide');
    resultContainer.classList.remove('hide');
    
    if (selectedCharacter && selectedCharacter.correct) {
        selectedCharacterResult.innerHTML = `<img src="${selectedCharacter.img}" alt="${selectedCharacter.name}">`;
    } else {
        selectedCharacterResult.innerHTML = '';
    }

    const totalQuestions = shuffledQuestions.length;
    scoreText.innerText = `Skor Kamu: ${score} dari ${totalQuestions}!`;

    const scorePercentage = (score / totalQuestions) * 100;
    let message = "";
    if (scorePercentage === 100) { message = "Sempurna! Kamu bisa claim hadiah kamu! 🏆"; } 
    else if (scorePercentage >= 75) { message = "Luar biasa! Kamu hebat sayang! ✨"; } 
    else if (scorePercentage >= 50) { message = "Bagus! Nanti kita pacaran lagi biar makin kenal! 👍"; } 
    else { message = "Hmm, kita perlu lebih banyak quality time nih kayaknya! 😊"; }
    scoreMessage.innerText = message;
}

function setStatusClass(element, correct) {
    if (correct) { element.classList.add('correct'); } 
    else { element.classList.add('incorrect'); }
}

function resetState() {
    clueBox.classList.remove('visible');
    clueBox.classList.add('hide'); 
    hintArea.classList.add('hide');

    // Sembunyikan semua stiker feedback di awal pertanyaan baru
    clearTimeout(feedbackTimeout);
    allFeedbackStickers.forEach(sticker => {
        sticker.classList.remove('show', 'hide-animation');
        sticker.classList.add('hide');
    });

    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// === Fungsi Progress Bar Pac-Man (Disederhanakan & Stabil) ===
function resetProgressBar() {
    progressFill.style.width = '0%';
    progressText.textContent = '0%';
    pacman.style.left = '0%';
}

function updateProgressBar() {
    const questionsAnswered = currentQuestionIndex;
    const totalQuestions = shuffledQuestions.length;
    
    const progressPercentage = (questionsAnswered / totalQuestions) * 100;
    
    progressFill.style.width = `${progressPercentage}%`;
    pacman.style.left = `${progressPercentage}%`;
    progressText.textContent = `${Math.round(progressPercentage)}%`;
}


// === EVENT LISTENERS GLOBAL ===
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});

playAgainButton.addEventListener('click', () => {
    if (isAudioInitialized) {
        quizSound.pause();
        homeSound.play();
    }
    quizPage.classList.remove('active');
    homepage.classList.add('active');
    initializeApp();
});

// Listener untuk suara klik di seluruh halaman
document.addEventListener('click', () => {
    if (!isAudioInitialized) {
        initializeAudio();
    }
    playClickSound();
});


// === INISIALISASI APLIKASI ===
function initializeApp() {
    createCharacterCards();
    createParticles();
    if (homepage && !homepage.dataset.hasMouseMoveListener) {
        homepage.addEventListener('mousemove', handleMouseMove);
        homepage.dataset.hasMouseMoveListener = 'true';
    }
    homepage.classList.add('active');
    
    if (isAudioInitialized) {
        quizSound.pause();
        homeSound.currentTime = 0;
        homeSound.play();
    }
}

initializeApp();