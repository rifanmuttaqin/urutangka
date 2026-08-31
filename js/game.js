// ─── Global Functions (defined first for onclick handlers) ─────

function toggleFullscreen() {
    console.log('toggleFullscreen called');
    try {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error('Fullscreen request failed:', err);
            });
        } else {
            document.exitFullscreen();
        }
    } catch (err) {
        console.error('Fullscreen error:', err);
    }
}

function showEndGamePopup() {
    console.log('showEndGamePopup called');
    try {
        if (typeof sfxEndGame !== 'undefined') {
            sfxEndGame.currentTime = 0;
            sfxEndGame.play();
        }
    } catch (_) {}

    const modal = document.getElementById('end-game-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function cancelEndGame() {
    console.log('cancelEndGame called');
    const modal = document.getElementById('end-game-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function confirmEndGame() {
    console.log('confirmEndGame called');
    const modal = document.getElementById('end-game-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    // Hide stop button
    const stopBtn = document.getElementById('btn-end-game');
    if (stopBtn) stopBtn.classList.add('hidden');

    if (typeof state !== 'undefined') {
        state.isGameOver = true;
        if (typeof stopTimer === 'function') stopTimer();
    }

    try {
        if (typeof bgMusic !== 'undefined') bgMusic.volume = 0;
        if (typeof sfxFinalScore !== 'undefined') {
            sfxFinalScore.currentTime = 0;
            sfxFinalScore.play();
        }
    } catch (_) {}

    showScoreModal();
}

function showScoreModal() {
    console.log('showScoreModal called');
    const finalScoreEl = document.getElementById('final-score');
    const finalTimeEl = document.getElementById('final-time');

    if (finalScoreEl && typeof state !== 'undefined') {
        finalScoreEl.textContent = state.score;
    }
    if (finalTimeEl && typeof state !== 'undefined') {
        finalTimeEl.textContent = typeof formatTime === 'function' ? formatTime(state.timerSeconds) : '00:00';
    }

    const modal = document.getElementById('score-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }

    if (typeof spawnConfetti === 'function') {
        spawnConfetti();
        setTimeout(() => spawnConfetti(), 400);
    }
}

function closeScoreModal() {
    console.log('closeScoreModal called');
    const modal = document.getElementById('score-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }

    if (typeof resetGame === 'function') resetGame();
}

// Attach to window immediately
window.toggleFullscreen = toggleFullscreen;
window.showEndGamePopup = showEndGamePopup;
window.cancelEndGame = cancelEndGame;
window.confirmEndGame = confirmEndGame;
window.showScoreModal = showScoreModal;
window.closeScoreModal = closeScoreModal;

// Game State
const MAX_QUESTIONS = 20;
const state = {
    score: 0,
    questionNum: 0,
    currentSequence: [],   // full ascending sequence
    blanks: [],            // indices that are blanks
    answers: [],           // correct answers for blanks
    inputRefs: [],         // DOM input references
    choices: [],           // answer choices for mascot area
    focusedInputIndex: -1, // index of currently focused input
    isChecking: false,     // prevent double-fire
    isGameOver: false,     // victory state
    timerSeconds: 0,       // elapsed seconds
    timerInterval: null,   // setInterval ID
};

// Audio from assets
const sfxCorrect = [new Audio('asset/music/berhasil_1.mp3'), new Audio('asset/music/berhasil_2.mp3')];
const sfxWrong = new Audio('asset/music/salah_jawab.mp3');
const sfxFinish = new Audio('asset/music/berhasil_finish.mp3');
const sfxOpening = new Audio('asset/music/opening.mp3');
const sfxEndGame = new Audio('asset/music/akhiri_permainan_sekarang.mp3');
const sfxFinalScore = new Audio('asset/music/nilai_akhir_dikumpulkan.mp3');
const bgMusic = new Audio('asset/music/backsong.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.15;

function playCorrect() {
    try { sfxCorrect[Math.floor(Math.random() * 2)].play(); } catch (_) {}
}

function playWrong() {
    try { sfxWrong.currentTime = 0; sfxWrong.play(); } catch (_) {}
}

function playFinish() {
    try { bgMusic.volume = 0; sfxFinish.play(); } catch (_) {}
}

function playOpening() {
    try { sfxOpening.play(); bgMusic.currentTime = 0; bgMusic.play(); } catch (_) {}
}

// DOM refs
let numberRow = document.getElementById('number-row');
let feedbackEl = document.getElementById('feedback');
let mascotArea = document.getElementById('mascot-area');
const scoreEl = document.getElementById('score');
const questionNumEl = document.getElementById('question-num');
const timerEl = document.getElementById('timer');
const gameCard = document.getElementById('game-card');

// ─── Timer ────────────────────────────────────────────────────

function formatTime(seconds) {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
}

function startTimer() {
    state.timerSeconds = 0;
    timerEl.textContent = '00:00';
    state.timerInterval = setInterval(() => {
        state.timerSeconds++;
        timerEl.textContent = formatTime(state.timerSeconds);
    }, 1000);
}

function stopTimer() {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
}

function showStartScreen() {
    numberRow.innerHTML = '';
    feedbackEl.innerHTML = '';
    if (mascotArea) mascotArea.innerHTML = '';
    gameCard.innerHTML = `
        <div class="absolute -top-4 -right-4 w-20 h-20 bg-yellow-200 rounded-full opacity-40"></div>
        <div class="absolute -bottom-6 -left-6 w-24 h-24 bg-pink-200 rounded-full opacity-40"></div>
        <div class="relative z-10 flex flex-col items-center text-center py-8">
            <div class="text-5xl mb-4 animate-float">&#127942;</div>
            <h2 class="text-2xl md:text-3xl font-bold text-purple-500 mb-2">Siap Bermain?</h2>
            <p class="text-lg text-gray-500 mb-6">Lengkapi angka yang hilang!</p>
            <button id="btn-start" class="bg-green-400 hover:bg-green-500 text-white text-xl font-bold py-4 px-10 rounded-full shadow-lg transition-all duration-200 active:scale-95 animate-bounce-in">
                Mulai! &#127918;
            </button>
        </div>
    `;
    document.getElementById('btn-start').addEventListener('click', startGame);
}

function startGame() {
    playOpening();
    // Show stop button when game starts
    const stopBtn = document.getElementById('btn-end-game');
    if (stopBtn) stopBtn.classList.remove('hidden');
    // Rebuild game card inner HTML to game structure
    gameCard.innerHTML = `
        <div class="absolute -top-4 -right-4 w-20 h-20 bg-yellow-200 rounded-full opacity-40"></div>
        <div class="absolute -bottom-6 -left-6 w-24 h-24 bg-pink-200 rounded-full opacity-40"></div>
        <div class="text-center mb-6 relative z-10">
            <p id="instruction" class="text-lg md:text-2xl text-gray-600 font-semibold">Geser angka ke kotak yang kosong!</p>
        </div>
        <div id="number-row" class="flex flex-nowrap items-center justify-center gap-1 md:gap-3 mb-6 relative z-10"></div>
        <div id="feedback" class="text-center h-14 flex items-center justify-center relative z-10"></div>
    `;
    numberRow = document.getElementById('number-row');
    feedbackEl = document.getElementById('feedback');
    mascotArea = document.getElementById('mascot-area');
    startTimer();
    generateQuestion();
}

// Animals pool for random mascot rotation
const animals = [
    'asset/img/row-1-column-1.jpg',
    'asset/img/row-1-column-2.jpg',
    'asset/img/row-1-column-3.jpg',
    'asset/img/row-1-column-1.jpg',
    'asset/img/row-2-column-2.jpg',
    'asset/img/row-2-column-3.jpg',
];

function pickRandom(arr, n) {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n);
}

function generateChoices() {
    const correctAnswers = [...state.answers];
    const usedNumbers = new Set(state.currentSequence);
    const distractors = [];

    // Generate distractor numbers (not in current sequence, within 1-20)
    const available = [];
    for (let n = 1; n <= 20; n++) {
        if (!usedNumbers.has(n) && !correctAnswers.includes(n)) {
            available.push(n);
        }
    }

    // Add enough distractors to have a good set of choices
    const numDistractors = Math.min(available.length, Math.max(2, 4 - correctAnswers.length));
    const chosenDistractors = pickRandom(available, numDistractors);

    // Combine correct answers and distractors, then shuffle
    state.choices = [...correctAnswers, ...chosenDistractors].sort(() => Math.random() - 0.5);
}

function renderChoices() {
    mascotArea.innerHTML = '';

    state.choices.forEach((num, idx) => {
        const btn = document.createElement('div');
        btn.className = 'mascot-choice relative flex flex-col items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white border-3 border-purple-300 shadow-lg cursor-grab select-none touch-none';
        btn.setAttribute('data-value', num);
        btn.setAttribute('aria-label', `Geser angka ${num}`);

        // Animal mascot background
        const animalIdx = idx % animals.length;
        const animalImg = document.createElement('img');
        animalImg.src = animals[animalIdx];
        animalImg.alt = '';
        animalImg.className = 'absolute inset-0 w-full h-full object-contain opacity-15 pointer-events-none rounded-2xl';
        btn.appendChild(animalImg);

        // Number text
        const numSpan = document.createElement('span');
        numSpan.className = 'relative z-10 text-xl md:text-3xl font-bold text-purple-600 pointer-events-none';
        numSpan.textContent = num;
        btn.appendChild(numSpan);

        // Drag hint arrow
        const arrow = document.createElement('span');
        arrow.className = 'absolute -top-1 -right-1 text-xs bg-pink-400 text-white rounded-full w-5 h-5 flex items-center justify-center pointer-events-none opacity-70';
        arrow.innerHTML = '&#8593;';
        btn.appendChild(arrow);

        // Touch drag
        btn.addEventListener('touchstart', (e) => startDrag(e, num, btn), { passive: false });

        // Mouse drag
        btn.addEventListener('mousedown', (e) => startDrag(e, num, btn));

        mascotArea.appendChild(btn);
    });

    // Drag hint
    const hint = document.createElement('p');
    hint.className = 'w-full text-center text-sm md:text-base font-bold text-purple-500 mt-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-1.5 shadow-md pointer-events-none';
    hint.textContent = 'Geser ke atas ke kotak soal';
    mascotArea.appendChild(hint);
}

// ─── Drag and Drop System ─────────────────────────────────────

let dragState = {
    active: false,
    value: null,
    clone: null,
    sourceBtn: null,
    hoveredInput: null,
};

function startDrag(e, num, btn) {
    if (state.isChecking || state.isGameOver) return;
    e.preventDefault();

    const pos = getEventPos(e);

    dragState.active = true;
    dragState.value = num;
    dragState.sourceBtn = btn;

    // Create visual clone
    const clone = btn.cloneNode(true);
    clone.className = clone.className.replace('cursor-grab', 'cursor-grabbing');
    clone.style.position = 'fixed';
    clone.style.zIndex = '9999';
    clone.style.pointerEvents = 'none';
    clone.style.transition = 'none';
    clone.style.transform = 'scale(1.15)';
    clone.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
    clone.style.borderColor = '#ff6b9d';
    clone.style.left = (pos.x - 32) + 'px';
    clone.style.top = (pos.y - 32) + 'px';
    document.body.appendChild(clone);
    dragState.clone = clone;

    // Dim source button
    btn.style.opacity = '0.4';

    // Add move/end listeners
    if (e.type === 'touchstart') {
        document.addEventListener('touchmove', onDragMove, { passive: false });
        document.addEventListener('touchend', onDragEnd);
        document.addEventListener('touchcancel', onDragCancel);
    } else {
        document.addEventListener('mousemove', onDragMove);
        document.addEventListener('mouseup', onDragEnd);
    }
}

function onDragMove(e) {
    if (!dragState.active) return;
    e.preventDefault();

    const pos = getEventPos(e);

    // Move clone
    dragState.clone.style.left = (pos.x - 32) + 'px';
    dragState.clone.style.top = (pos.y - 32) + 'px';

    // Highlight input under finger/cursor
    const target = document.elementFromPoint(pos.x, pos.y);
    clearHoverHighlight();

    if (target && target.tagName === 'INPUT' && state.inputRefs.includes(target) && !target.disabled) {
        target.classList.add('drag-hover');
        dragState.hoveredInput = target;
    } else {
        dragState.hoveredInput = null;
    }
}

function onDragEnd(e) {
    if (!dragState.active) return;

    const pos = getEventPos(e);
    const target = document.elementFromPoint(pos.x, pos.y);

    // Check if dropped on an input
    let dropTarget = null;
    if (target && target.tagName === 'INPUT' && state.inputRefs.includes(target) && !target.disabled) {
        dropTarget = target;
    } else if (dragState.hoveredInput && !dragState.hoveredInput.disabled) {
        dropTarget = dragState.hoveredInput;
    }

    if (dropTarget) {
        // Fill the input
        dropTarget.value = dragState.value;
        dropTarget.focus();
        state.focusedInputIndex = state.inputRefs.indexOf(dropTarget);

        // Animate the input
        dropTarget.classList.add('animate-pop');
        setTimeout(() => dropTarget.classList.remove('animate-pop'), 300);

        // Check if all ready
        checkIfReady();
    }

    cleanupDrag();
}

function onDragCancel() {
    cleanupDrag();
}

function cleanupDrag() {
    clearHoverHighlight();

    if (dragState.clone) {
        dragState.clone.remove();
    }
    if (dragState.sourceBtn) {
        dragState.sourceBtn.style.opacity = '1';
    }

    dragState.active = false;
    dragState.value = null;
    dragState.clone = null;
    dragState.sourceBtn = null;
    dragState.hoveredInput = null;

    // Remove listeners
    document.removeEventListener('touchmove', onDragMove);
    document.removeEventListener('touchend', onDragEnd);
    document.removeEventListener('touchcancel', onDragCancel);
    document.removeEventListener('mousemove', onDragMove);
    document.removeEventListener('mouseup', onDragEnd);
}

function clearHoverHighlight() {
    state.inputRefs.forEach(input => input.classList.remove('drag-hover'));
}

function getEventPos(e) {
    if (e.touches && e.touches.length > 0) {
        return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
    if (e.changedTouches && e.changedTouches.length > 0) {
        return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
}

// ─── Question Generator ───────────────────────────────────────

function generateQuestion() {
    // Sequence length: 7-8 (min 7 per spec)
    const seqLen = 7 + Math.floor(Math.random() * 2); // 7..8
    // Random start: ensure end (start + seqLen - 1) <= 20
    const maxStart = 20 - seqLen + 1;
    const start = 1 + Math.floor(Math.random() * maxStart);

    const sequence = [];
    for (let i = 0; i < seqLen; i++) sequence.push(start + i);

    // Number of blanks: at least 1, at most seqLen - 1 (always show at least 1 number)
    const maxBlanks = Math.min(seqLen - 1, Math.floor(seqLen * 0.6));
    const numBlanks = 1 + Math.floor(Math.random() * Math.max(1, maxBlanks));

    // Pick random indices for blanks
    const indices = Array.from({ length: seqLen }, (_, i) => i);
    const blankIndices = pickRandom(indices, numBlanks).sort((a, b) => a - b);

    state.currentSequence = sequence;
    state.blanks = blankIndices;
    state.answers = blankIndices.map(i => sequence[i]);
    state.inputRefs = [];
    state.focusedInputIndex = -1;
    state.isChecking = false;

    state.questionNum++;
    questionNumEl.textContent = `${state.questionNum}/${MAX_QUESTIONS}`;

    generateChoices();
    renderQuestion();
    renderChoices();
}

// ─── Render ───────────────────────────────────────────────────

function renderQuestion() {
    numberRow.innerHTML = '';
    feedbackEl.innerHTML = '';
    gameCard.classList.remove('animate-shake');

    // Cycle through 6 available animal images for all positions
    const shuffledAnimals = [...animals].sort(() => Math.random() - 0.5);

    state.currentSequence.forEach((num, idx) => {
        // Every block (input or number) gets a wrapper with an animal hat
        const wrapper = document.createElement('div');
        wrapper.className = 'flex flex-col items-center animate-bounce-in';
        wrapper.style.animationDelay = `${idx * 0.08}s`;

        // Animal hat
        const hat = document.createElement('img');
        hat.src = shuffledAnimals[idx % shuffledAnimals.length];
        hat.alt = 'mascot';
        hat.className = 'w-7 h-7 md:w-12 md:h-12 object-contain -mb-1';
        hat.setAttribute('aria-hidden', 'true');
        wrapper.appendChild(hat);

        if (state.blanks.includes(idx)) {
            // Create drop slot (read-only, filled only by drag)
            const input = document.createElement('input');
            input.type = 'text';
            input.readOnly = true;
            input.className = 'drop-slot w-8 h-8 md:w-16 md:h-16 text-center text-sm md:text-2xl font-bold rounded-lg md:rounded-xl border-2 md:border-4 border-dashed border-blue-300 bg-blue-50 text-blue-600 transition-all duration-200 cursor-default';
            input.setAttribute('data-index', idx);
            input.setAttribute('aria-label', `Angka hilang di posisi ${idx + 1}`);

            state.inputRefs.push(input);
            wrapper.appendChild(input);
        } else {
            // Show number as block
            const block = document.createElement('div');
            block.className = 'w-8 h-8 md:w-16 md:h-16 flex items-center justify-center text-sm md:text-2xl font-bold rounded-lg md:rounded-xl text-white shadow-md';

            // Color palette for number blocks
            const colors = ['bg-pink-400', 'bg-purple-400', 'bg-candy-orange', 'bg-green-400', 'bg-blue-400', 'bg-red-400'];
            block.classList.add(colors[idx % colors.length]);
            block.textContent = num;
            wrapper.appendChild(block);
        }

        numberRow.appendChild(wrapper);
    });

    // Track focus on slots for drag targeting
    state.inputRefs.forEach((input, i) => {
        input.addEventListener('focus', () => {
            state.focusedInputIndex = i;
        });
    });
}

function checkIfReady() {
    if (state.isChecking) return;
    // Only validate when every input has enough digits to match its answer
    const allReady = state.inputRefs.every((input, i) => {
        const val = input.value.trim();
        const expectedDigits = String(state.answers[i]).length;
        return val.length >= expectedDigits;
    });
    if (allReady) {
        validateAnswers();
    }
}

// ─── Validation ───────────────────────────────────────────────

function validateAnswers() {
    state.isChecking = true;
    let allCorrect = true;

    state.inputRefs.forEach((input, i) => {
        const userVal = parseInt(input.value, 10);
        const correctVal = state.answers[i];

        if (userVal === correctVal) {
            // Green success
            input.className = input.className
                .replace('border-blue-300 bg-blue-50 text-blue-600', 'border-green-400 bg-green-100 text-green-600');
            input.classList.add('animate-pop');
            input.disabled = true;
        } else {
            // Wrong
            allCorrect = false;
            input.className = input.className
                .replace('border-blue-300 bg-blue-50 text-blue-600', 'border-orange-300 bg-orange-100 text-orange-500');
            input.classList.add('animate-shake');
        }
    });

    if (allCorrect) {
        onCorrect();
    } else {
        onWrong();
    }
}

function onCorrect() {
    state.score++;
    scoreEl.textContent = state.score;
    scoreEl.classList.add('animate-pop');
    setTimeout(() => scoreEl.classList.remove('animate-pop'), 300);

    playCorrect();
    showFeedback(true);
    spawnConfetti();

    // Check if game complete
    if (state.questionNum >= MAX_QUESTIONS) {
        setTimeout(() => showVictory(), 1200);
        return;
    }

    // Next question after delay
    setTimeout(() => {
        generateQuestion();
    }, 1400);
}

function onWrong() {
    playWrong();
    showFeedback(false);
    gameCard.classList.add('animate-shake');

    // Reset wrong inputs after a moment so child can retry
    setTimeout(() => {
        state.inputRefs.forEach(input => {
            if (input.disabled) return; // skip correct ones
            input.value = '';
            input.className = input.className
                .replace('border-orange-300 bg-orange-100 text-orange-500', 'border-blue-300 bg-blue-50 text-blue-600');
            input.classList.remove('animate-shake');
        });
        state.isChecking = false;
        // Focus first empty input
        const firstEmpty = state.inputRefs.find(i => !i.disabled);
        if (firstEmpty) firstEmpty.focus();
    }, 800);
}

function showFeedback(isCorrect) {
    if (isCorrect) {
        const messages = ['Hebat! &#127775;', 'Benar! &#128077;', 'Pintar! &#127942;', 'Luar biasa! &#128077;', 'Jago! &#127775;'];
        const msg = messages[Math.floor(Math.random() * messages.length)];
        feedbackEl.innerHTML = `
            <div class="animate-bounce-in">
                <span class="text-2xl md:text-3xl font-bold text-green-500">${msg}</span>
            </div>`;
    } else {
        feedbackEl.innerHTML = `
            <div class="animate-bounce-in">
                <span class="text-xl md:text-2xl font-bold text-orange-400">Coba lagi ya! &#128522;</span>
            </div>`;
    }
}

// ─── Confetti ─────────────────────────────────────────────────

function spawnConfetti() {
    const colors = ['#ff6b9d', '#c44dff', '#4dc9ff', '#51cf66', '#ffd43b', '#ff922b'];
    for (let i = 0; i < 24; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + 'vw';
        piece.style.top = '-10px';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (1.5 + Math.random()) + 's';
        piece.style.animationDelay = (Math.random() * 0.5) + 's';
        piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        piece.style.width = (8 + Math.random() * 10) + 'px';
        piece.style.height = (8 + Math.random() * 10) + 'px';
        document.body.appendChild(piece);
        setTimeout(() => piece.remove(), 3000);
    }
}

// ─── Victory Screen ──────────────────────────────────────────

function showVictory() {
    state.isGameOver = true;
    stopTimer();
    playFinish();
    // Hide stop button
    const stopBtn = document.getElementById('btn-end-game');
    if (stopBtn) stopBtn.classList.add('hidden');
    // Extra confetti burst
    spawnConfetti();
    setTimeout(() => spawnConfetti(), 400);
    setTimeout(() => spawnConfetti(), 800);

    // Pick 3 random animals for celebration
    const celebrationAnimals = pickRandom(animals, 3);

    numberRow.innerHTML = '';
    feedbackEl.innerHTML = '';
    if (mascotArea) mascotArea.innerHTML = '';

    gameCard.innerHTML = `
        <div class="absolute -top-4 -right-4 w-20 h-20 bg-yellow-200 rounded-full opacity-40"></div>
        <div class="absolute -bottom-6 -left-6 w-24 h-24 bg-pink-200 rounded-full opacity-40"></div>
        <div class="relative z-10 flex flex-col items-center text-center py-4">
            <div class="text-6xl mb-2 animate-star-spin">&#127942;</div>
            <h2 class="text-3xl md:text-4xl font-bold text-purple-500 mb-2">Selamat!</h2>
            <p class="text-xl md:text-2xl text-gray-600 mb-4">Kamu sudah menyelesaikan semua soal!</p>
            <div class="flex items-center gap-4 mb-6 flex-wrap justify-center">
                <div class="flex items-center gap-2 bg-yellow-100 rounded-full px-5 py-2 shadow-md">
                    <span class="text-2xl">&#11088;</span>
                    <span class="text-2xl font-bold text-yellow-500">${state.score}</span>
                    <span class="text-base text-gray-500">/ ${MAX_QUESTIONS}</span>
                </div>
                <div class="flex items-center gap-2 bg-blue-100 rounded-full px-5 py-2 shadow-md">
                    <span class="text-2xl">&#9201;</span>
                    <span class="text-2xl font-bold text-blue-500">${formatTime(state.timerSeconds)}</span>
                </div>
            </div>
            <div class="flex items-center gap-3 mb-6">
                <img src="${celebrationAnimals[0]}" class="w-14 h-14 object-contain animate-float" style="animation-delay:0s" alt="">
                <img src="${celebrationAnimals[1]}" class="w-14 h-14 object-contain animate-float" style="animation-delay:0.5s" alt="">
                <img src="${celebrationAnimals[2]}" class="w-14 h-14 object-contain animate-float" style="animation-delay:1s" alt="">
            </div>
            <button id="btn-replay" class="bg-purple-400 hover:bg-purple-500 text-white text-xl font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-200 active:scale-95">
                Main Lagi! &#128260;
            </button>
        </div>
    `;

    document.getElementById('btn-replay').addEventListener('click', resetGame);
}

function resetGame() {
    state.score = 0;
    state.questionNum = 0;
    state.isGameOver = false;
    state.isChecking = false;
    state.focusedInputIndex = -1;
    stopTimer();
    state.timerSeconds = 0;
    bgMusic.currentTime = 0;
    bgMusic.volume = 0.15;
    scoreEl.textContent = '0';
    timerEl.textContent = '00:00';
    questionNumEl.textContent = '1';
    // Clear mascot area
    if (mascotArea) mascotArea.innerHTML = '';
    // Hide stop button
    const stopBtn = document.getElementById('btn-end-game');
    if (stopBtn) stopBtn.classList.add('hidden');
    showStartScreen();
}

// ─── Init ─────────────────────────────────────────────────────

// Initialize event listeners for buttons
function initEventListeners() {
    // Fullscreen button
    const fullscreenBtn = document.getElementById('btn-fullscreen');
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', toggleFullscreen);
    }

    // Stop game button
    const stopBtn = document.getElementById('btn-end-game');
    if (stopBtn) {
        stopBtn.addEventListener('click', showEndGamePopup);
    }

    // Confirm end game button
    const confirmBtn = document.getElementById('btn-confirm-end');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', confirmEndGame);
    }

    // Cancel end game button
    const cancelBtn = document.getElementById('btn-cancel-end');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', cancelEndGame);
    }

    // Close score modal button
    const closeScoreBtn = document.getElementById('btn-close-score');
    if (closeScoreBtn) {
        closeScoreBtn.addEventListener('click', closeScoreModal);
    }
}

// Wait for DOM to be ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initEventListeners();
        showStartScreen();
    });
} else {
    initEventListeners();
    showStartScreen();
}
