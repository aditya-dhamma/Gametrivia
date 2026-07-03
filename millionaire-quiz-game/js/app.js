/* ==========================================
   WHO WANTS TO BE A MILLIONAIRE - GAME LOGIC
   Game Controller, Settings, Lifelines, & CRUD
   ========================================== */

class MillionaireGame {
    constructor() {
        // Default Ladder Values (Standard 15 levels)
        this.defaultMoneyLadder = [
            500000, 1000000, 2000000, 3000000, 5000000,       // Safe Haven 1: Level 5 (5 Juta)
            9000000, 15000000, 25000000, 40000000, 60000000,   // Safe Haven 2: Level 10 (60 Juta)
            100000000, 175000000, 250000000, 500000000, 1000000000 // Level 15 (1 Milyar)
        ];

        this.defaultPointsLadder = [
            100, 200, 300, 500, 1000,
            2000, 4000, 8000, 16000, 32000,
            64000, 125000, 250000, 500000, 1000000
        ];

        // Settings State
        this.settings = {
            mode: 'money', // 'money' or 'points'
            symbol: 'Rp',
            timerDuration: 30,
            ladder: [...this.defaultMoneyLadder]
        };

        // Game State
        this.questions = [];
        this.currentLevel = 1; // 1 to 15
        this.currentQuestion = null;
        this.timerVal = 30;
        this.timerInterval = null;
        this.isLocked = false;
        this.selectedOptionIdx = null;
        this.usedLifelines = {
            '5050': false,
            'audience': false,
            'phone': false,
            'switch': false
        };

        this.loadSettings();
        this.loadQuestions();
        this.initDOM();
    }

    /* ---------------------------------------------------
       STORAGE & SETTINGS MANAGEMENT
       --------------------------------------------------- */
    loadSettings() {
        const saved = localStorage.getItem('millionaire_settings');
        if (saved) {
            try {
                this.settings = JSON.parse(saved);
            } catch (e) {}
        }
        this.updateLobbyDisplay();
    }

    saveSettings() {
        localStorage.setItem('millionaire_settings', JSON.stringify(this.settings));
        this.updateLobbyDisplay();
    }

    loadQuestions() {
        const saved = localStorage.getItem('millionaire_custom_questions');
        if (saved) {
            try {
                this.questions = JSON.parse(saved);
            } catch (e) {
                this.questions = [...DEFAULT_QUESTIONS];
            }
        } else {
            this.questions = [...DEFAULT_QUESTIONS];
        }
    }

    saveQuestions() {
        localStorage.setItem('millionaire_custom_questions', JSON.stringify(this.questions));
    }

    formatPrize(val) {
        if (this.settings.mode === 'money') {
            const formatted = new Intl.NumberFormat('id-ID').format(val);
            return `${this.settings.symbol} ${formatted}`;
        } else {
            const formatted = new Intl.NumberFormat('id-ID').format(val);
            return `${formatted} ${this.settings.symbol}`;
        }
    }

    updateLobbyDisplay() {
        const modeText = this.settings.mode === 'money' 
            ? `Nominal Uang (${this.settings.symbol})` 
            : `Poin / Skor (${this.settings.symbol})`;
        document.getElementById('display-mode-label').innerText = modeText;
        
        const maxVal = this.settings.ladder[14] || 1000000000;
        document.getElementById('display-max-prize').innerText = this.formatPrize(maxVal);
    }

    /* ---------------------------------------------------
       DOM INITIALIZATION & EVENT BINDING
       --------------------------------------------------- */
    initDOM() {
        // Navigation Buttons
        document.getElementById('btn-start-game').addEventListener('click', () => this.startGame());
        document.getElementById('btn-restart').addEventListener('click', () => this.showScreen('screen-lobby'));

        // Ready Bridge Buttons
        document.getElementById('btn-ready-start').addEventListener('click', () => this.startQuestionReveal());
        document.getElementById('btn-ready-walk-away').addEventListener('click', () => this.walkAwayInPreparation());

        // Confirm Lock Answer Button
        document.getElementById('btn-confirm-lock').addEventListener('click', () => this.lockAndCheckAnswer());


        // Audio Toggle
        document.getElementById('btn-audio-toggle').addEventListener('click', () => {
            const isEnabled = window.soundEngine.toggleAudio();
            document.getElementById('audio-icon').innerText = isEnabled ? '🔊' : '🔇';
        });

        // Answer Selection Buttons (Allows changing choice before locking!)
        document.querySelectorAll('.answer-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const optIdx = parseInt(e.currentTarget.getAttribute('data-opt'));
                this.selectAnswerOption(optIdx);
            });
        });

        // Lifelines
        document.getElementById('life-5050').addEventListener('click', () => this.useLifeline5050());
        document.getElementById('life-audience').addEventListener('click', () => this.useLifelineAudience());
        document.getElementById('life-phone').addEventListener('click', () => this.useLifelinePhone());
        document.getElementById('life-switch').addEventListener('click', () => this.useLifelineSwitch());

        // Settings Modal
        document.getElementById('btn-open-settings').addEventListener('click', () => this.openSettingsModal());
        document.getElementById('btn-close-settings').addEventListener('click', () => this.closeModal('modal-settings'));
        document.getElementById('btn-save-settings').addEventListener('click', () => this.saveSettingsFromModal());
        document.getElementById('btn-reset-ladder').addEventListener('click', () => this.resetLadderDefaults());

        // Modals confirmation
        document.getElementById('btn-close-audience').addEventListener('click', () => this.closeModal('modal-audience'));
        document.getElementById('btn-confirm-audience').addEventListener('click', () => this.closeModal('modal-audience'));
        document.getElementById('btn-close-phone').addEventListener('click', () => this.closeModal('modal-phone'));
        document.getElementById('btn-confirm-phone').addEventListener('click', () => this.closeModal('modal-phone'));

        // Question Bank Editor Modal
        document.getElementById('btn-open-editor').addEventListener('click', () => this.openEditorModal());
        document.getElementById('btn-close-editor').addEventListener('click', () => this.closeModal('modal-editor'));
        document.getElementById('btn-reset-questions').addEventListener('click', () => {
            if (confirm("Kembalikan bank soal ke soal default asli?")) {
                this.questions = [...DEFAULT_QUESTIONS];
                this.saveQuestions();
                this.renderQuestionTable();
            }
        });

        // Editor Tabs
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.addEventListener('click', (e) => {
                document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                e.currentTarget.classList.add('active');
                const tabId = e.currentTarget.getAttribute('data-tab');
                document.getElementById(tabId).classList.add('active');
            });
        });

        // Form Add Question
        document.getElementById('form-question').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addNewQuestion();
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    /* ---------------------------------------------------
       GAME ENGINE & ARENA LOGIC
       --------------------------------------------------- */
    startGame() {
        this.currentLevel = 1;
        this.usedLifelines = { '5050': false, 'audience': false, 'phone': false, 'switch': false };
        
        // Reset lifeline buttons UI
        document.querySelectorAll('.lifeline-btn').forEach(btn => btn.classList.remove('used'));

        this.renderLadderSidebar();
        this.showScreen('screen-game');
        this.showReadyBridgeOverlay();
    }

    renderLadderSidebar() {
        const listEl = document.getElementById('ladder-list');
        if (!listEl) return;
        listEl.innerHTML = '';

        this.settings.ladder.forEach((prize, idx) => {
            const levelNum = idx + 1;
            const li = document.createElement('li');
            li.className = 'ladder-item';
            if (levelNum === 5 || levelNum === 10 || levelNum === 15) {
                li.classList.add('safe-haven');
            }
            if (levelNum === this.currentLevel) {
                li.classList.add('current');
            } else if (levelNum < this.currentLevel) {
                li.classList.add('passed');
            }

            li.innerHTML = `
                <span>${levelNum}.</span>
                <span>${this.formatPrize(prize)}</span>
            `;
            listEl.appendChild(li);
        });
    }


    showReadyBridgeOverlay() {
        this.isLocked = true;
        clearInterval(this.timerInterval);
        window.soundEngine.stopTensionBgm();

        const prizeVal = this.settings.ladder[this.currentLevel - 1];
        const currentWonPrize = this.currentLevel > 1 ? this.settings.ladder[this.currentLevel - 2] : 0;

        document.getElementById('ready-level-title').innerText = `SOAL ${this.currentLevel} DARI 15`;
        document.getElementById('ready-current-prize').innerText = this.formatPrize(currentWonPrize);
        document.getElementById('ready-prize-val').innerText = this.formatPrize(prizeVal);
        document.getElementById('ready-walkaway-val').innerText = this.formatPrize(currentWonPrize);
        
        // Hide Walk Away button on Soal 1 (Level 1 has 0 prize)
        const walkBtn = document.getElementById('btn-ready-walk-away');
        if (this.currentLevel === 1) {
            walkBtn.style.display = 'none';
        } else {
            walkBtn.style.display = 'block';
        }

        document.getElementById('ready-overlay').style.display = 'flex';
        document.getElementById('btn-confirm-lock').style.display = 'none';
    }

    walkAwayInPreparation() {
        if (confirm("Apakah Anda yakin ingin mundur sebelum melihat soal ini dan membawa pulang hadiah saat ini?")) {
            window.soundEngine.stopTensionBgm();
            const wonLevel = this.currentLevel - 1;
            const finalPrize = wonLevel > 0 ? this.settings.ladder[wonLevel - 1] : 0;

            const motivationalQuotes = [
                "\"Keberanian tahu kapan harus melangkah, dan kebijaksanaan tahu kapan harus berhenti.\" — Keputusan Luar Biasa!",
                "\"Mengetahui batas diri dan mengambil hasil kerja keras adalah tanda kematangan seorang pemenang.\"",
                "\"Strategi yang bijak! Anda membawa pulang hasil nyata dengan penuh rasa bangga.\"",
                "\"Setiap langkah adalah pencapaian. Selamat atas keberhasilan membawa pulang hadiah ini!\""
            ];
            const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

            document.getElementById('result-emoji').innerText = '🌟';
            document.getElementById('result-title').innerText = 'KEPUTUSAN BIJAK & CERDAS!';
            document.getElementById('result-desc').innerText = `${randomQuote}\n(Mundur sebelum Soal ${this.currentLevel})`;
            document.getElementById('final-prize-val').innerText = this.formatPrize(finalPrize);

            this.showScreen('screen-result');
        }
    }

    startQuestionReveal() {
        document.getElementById('ready-overlay').style.display = 'none';
        this.loadLevelQuestionWithReveal();
    }

    loadLevelQuestionWithReveal() {
        this.isLocked = true; // Locked during reveal animation
        this.selectedOptionIdx = null;
        document.getElementById('btn-confirm-lock').style.display = 'none';

        // Find question for current level
        let pool = this.questions.filter(q => q.level === this.currentLevel);
        if (pool.length === 0) {
            pool = DEFAULT_QUESTIONS.filter(q => q.level === this.currentLevel);
        }

        const qIndex = Math.floor(Math.random() * pool.length);
        this.currentQuestion = pool[qIndex] || DEFAULT_QUESTIONS[0];

        // Update Header UI
        document.getElementById('current-q-num').innerText = this.currentLevel;
        const prizeVal = this.settings.ladder[this.currentLevel - 1];
        document.getElementById('current-target-val').innerText = this.formatPrize(prizeVal);

        // Hide elements initially for gradual reveal
        document.getElementById('question-text').innerText = '...';
        const answerBtns = document.querySelectorAll('.answer-btn');
        answerBtns.forEach((btn, idx) => {
            btn.className = 'hex-box answer-btn';
            btn.disabled = true;
            document.getElementById(`opt-text-${idx}`).innerText = '...';
        });

        this.renderLadderSidebar();

        // STEP 1: Tampilkan teks pertanyaan (0.8s)
        setTimeout(() => {
            document.getElementById('question-text').innerText = this.currentQuestion.question;
            window.soundEngine.playTone(400, 'sine', 0.2, 0.2);

            // STEP 2: Tampilkan Pilihan A, B, C, D bertahap secara LAMBAT & DRAMATIS (1.2s per opsi)
            let optIdx = 0;
            const revealInterval = setInterval(() => {
                if (optIdx < 4) {
                    document.getElementById(`opt-text-${optIdx}`).innerText = this.currentQuestion.options[optIdx];
                    answerBtns[optIdx].disabled = false;
                    window.soundEngine.playTone(500 + (optIdx * 80), 'sine', 0.15, 0.2);
                    optIdx++;
                } else {
                    clearInterval(revealInterval);
                    // STEP 3: Seluruh opsi selesai ditampilkan -> UNLOCK JAWABAN & MULAI TIMER + BGM!
                    this.isLocked = false;
                    window.soundEngine.startTensionBgm(this.currentLevel);
                    this.startTimer();
                }
            }, 1200); // 1.2s per opsi (Lambat & Dramatis)
        }, 800);
    }

    startTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }

        this.timerVal = parseInt(this.settings.timerDuration) || 30;
        const totalDuration = this.timerVal;

        const timerCircle = document.getElementById('timer-circle');
        const timerValEl = document.getElementById('timer-val');
        const timerBox = document.getElementById('timer-box');

        if (timerBox) timerBox.classList.remove('warning');
        if (timerValEl) timerValEl.innerText = this.timerVal;
        if (timerCircle) timerCircle.style.strokeDashoffset = '0';

        this.timerInterval = setInterval(() => {
            this.timerVal--;
            if (timerValEl) timerValEl.innerText = this.timerVal;
            window.soundEngine.playTick();

            // Circular progress stroke offset (283 is circle circumference)
            if (timerCircle) {
                const pct = (totalDuration - this.timerVal) / totalDuration;
                timerCircle.style.strokeDashoffset = (pct * 283).toString();
            }

            if (this.timerVal <= 10 && timerBox) {
                timerBox.classList.add('warning');
            }

            if (this.timerVal <= 0) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
                this.timeOutGameOver();
            }
        }, 1000);
    }

    selectAnswerOption(optIdx) {
        if (this.isLocked) return;

        // Save selected index (0 for A, 1 for B, 2 for C, 3 for D)
        this.selectedOptionIdx = parseInt(optIdx);
        const labelStr = ['A', 'B', 'C', 'D'][this.selectedOptionIdx];

        // Highlight selected button (blue glow state), reset others
        const answerBtns = document.querySelectorAll('.answer-btn');
        answerBtns.forEach((btn, idx) => {
            btn.classList.remove('state-selected', 'state-locked');
            if (idx === this.selectedOptionIdx) {
                btn.classList.add('state-selected');
            }
        });

        // Show "KUNCI JAWABAN [A/B/C/D]" button so player can confirm when ready
        const lockBtn = document.getElementById('btn-confirm-lock');
        if (lockBtn) {
            document.getElementById('selected-opt-label').innerText = labelStr;
            lockBtn.style.display = 'inline-flex';
        }

        window.soundEngine.playTone(600, 'sine', 0.1, 0.2);
    }

    lockAndCheckAnswer(isAutoTimeout = false) {
        if (this.selectedOptionIdx === null || this.selectedOptionIdx === undefined) return;
        
        // Disable selecting or locking multiple times
        this.isLocked = true;
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }

        const lockBtn = document.getElementById('btn-confirm-lock');
        if (lockBtn) lockBtn.style.display = 'none';

        const selectedIdx = this.selectedOptionIdx;
        const btnElement = document.querySelectorAll('.answer-btn')[selectedIdx];

        // Play answer lock sound & add visual flashing orange state
        window.soundEngine.playLockAnswer();
        if (btnElement) {
            btnElement.classList.remove('state-selected');
            btnElement.classList.add('state-locked');
        }

        // Dramatic suspense delay (2.5 seconds) before checking
        setTimeout(() => {
            if (btnElement) btnElement.classList.remove('state-locked');

            if (selectedIdx === this.currentQuestion.correct) {
                // CORRECT ANSWER!
                if (btnElement) btnElement.classList.add('state-correct');
                window.soundEngine.playCorrectSound();

                setTimeout(() => {
                    if (this.currentLevel >= 15) {
                        // GRAND VICTORY!
                        this.triggerGameVictory();
                    } else {
                        // Advance to next level -> Show Ready Bridge Overlay!
                        this.currentLevel++;
                        this.showReadyBridgeOverlay();
                    }
                }, 2000);

            } else {
                // WRONG ANSWER!
                if (btnElement) btnElement.classList.add('state-wrong');
                
                const correctBtn = document.querySelectorAll('.answer-btn')[this.currentQuestion.correct];
                if (correctBtn) correctBtn.classList.add('state-correct');

                window.soundEngine.playWrongSound();

                setTimeout(() => {
                    this.triggerGameOver(false);
                }, 2500);
            }
        }, 2500);
    }

    timeOutGameOver() {
        // BILA PESERTA SUDAH MEMILIH SALAH SATU OPSI SEBELUM WAKTU HABIS:
        // Otomatis Kunci Opsi Jawaban Terpilih tersebut!
        if (this.selectedOptionIdx !== null && this.selectedOptionIdx !== undefined) {
            this.lockAndCheckAnswer(true);
            return;
        }

        // BILA PESERTA SAMA SEKALI BELUM MEMILIH OPSI:
        // Otomatis Kalah karena kehabisan waktu!
        this.isLocked = true;
        window.soundEngine.stopTensionBgm();
        window.soundEngine.playWrongSound();

        const correctBtn = document.querySelectorAll('.answer-btn')[this.currentQuestion.correct];
        if (correctBtn) correctBtn.classList.add('state-correct');

        setTimeout(() => {
            this.triggerGameOver(true);
        }, 2000);
    }





    walkAway() {
        if (this.isLocked) return;
        if (confirm("Apakah Anda yakin ingin berhenti dan membawa pulang hadiah saat ini?")) {
            clearInterval(this.timerInterval);
            window.soundEngine.stopTensionBgm();

            const wonLevel = this.currentLevel - 1;
            const finalPrize = wonLevel > 0 ? this.settings.ladder[wonLevel - 1] : 0;

            document.getElementById('result-emoji').innerText = '💰';
            document.getElementById('result-title').innerText = 'KAPITULASI DENGAN BIJAK!';
            document.getElementById('result-desc').innerText = `Anda memutuskan untuk berhenti di Soal ${this.currentLevel}.`;
            document.getElementById('final-prize-val').innerText = this.formatPrize(finalPrize);

            this.showScreen('screen-result');
        }
    }



    triggerGameOver(isTimeout = false) {
        window.soundEngine.stopTensionBgm();
        
        // Calculate guaranteed prize based on Safe Havens (Level 5 or Level 10)
        let safePrize = 0;
        if (this.currentLevel > 10) {
            safePrize = this.settings.ladder[9]; // Level 10
        } else if (this.currentLevel > 5) {
            safePrize = this.settings.ladder[4]; // Level 5
        }

        document.getElementById('result-emoji').innerText = '💥';
        document.getElementById('result-title').innerText = isTimeout ? 'WAKTU HABIS!' : 'JAWABAN SALAH!';
        document.getElementById('result-desc').innerText = safePrize > 0 
            ? `Anda berhasil mengamankan Titik Aman!` 
            : `Sayang sekali langkah Anda terhenti di Soal ${this.currentLevel}.`;
        
        document.getElementById('final-prize-val').innerText = this.formatPrize(safePrize);
        this.showScreen('screen-result');
    }

    triggerGameVictory() {
        window.soundEngine.playVictoryFanfare();
        const topPrize = this.settings.ladder[14];

        document.getElementById('result-emoji').innerText = '🏆';
        document.getElementById('result-title').innerText = 'LUAR BIASA! JUTAWAN SEJATI!';
        document.getElementById('result-desc').innerText = 'Selamat! Anda berhasil menjawab 15 pertanyaan dengan sempurna!';
        document.getElementById('final-prize-val').innerText = this.formatPrize(topPrize);

        this.showScreen('screen-result');
    }

    /* ---------------------------------------------------
       LIFELINES IMPLEMENTATION
       --------------------------------------------------- */
    useLifeline5050() {
        if (this.usedLifelines['5050'] || this.isLocked) return;
        this.usedLifelines['5050'] = true;
        document.getElementById('life-5050').classList.add('used');
        window.soundEngine.playLifelineSound();

        const correctIdx = this.currentQuestion.correct;
        let wrongIndices = [0, 1, 2, 3].filter(idx => idx !== correctIdx);
        
        // Shuffle and pick 2 wrong options to hide
        wrongIndices.sort(() => Math.random() - 0.5);
        const toHide = wrongIndices.slice(0, 2);

        toHide.forEach(idx => {
            const btn = document.querySelectorAll('.answer-btn')[idx];
            if (btn) btn.classList.add('hidden-5050');
        });
    }

    useLifelineAudience() {
        if (this.usedLifelines['audience'] || this.isLocked) return;
        this.usedLifelines['audience'] = true;
        document.getElementById('life-audience').classList.add('used');
        window.soundEngine.playLifelineSound();

        const correctIdx = this.currentQuestion.correct;
        const pollBarsContainer = document.getElementById('poll-bars');
        pollBarsContainer.innerHTML = '';

        // Generate weighted random percentages favors correct answer
        let correctPct = 40 + Math.floor(Math.random() * 45); // 40% - 85%
        let remainingPct = 100 - correctPct;

        let p0 = Math.floor(Math.random() * remainingPct);
        let p1 = Math.floor(Math.random() * (remainingPct - p0));
        let p2 = remainingPct - p0 - p1;

        let pcts = [p0, p1, p2];
        pcts.splice(correctIdx, 0, correctPct);

        const labels = ['A', 'B', 'C', 'D'];
        labels.forEach((lbl, idx) => {
            const wrapper = document.createElement('div');
            wrapper.className = 'poll-bar-wrapper';
            wrapper.innerHTML = `
                <span class="poll-pct">${pcts[idx]}%</span>
                <div class="poll-bar" style="height: ${pcts[idx]}%;"></div>
                <span class="poll-label">${lbl}</span>
            `;
            pollBarsContainer.appendChild(wrapper);
        });

        document.getElementById('modal-audience').classList.add('active');
    }

    useLifelinePhone() {
        if (this.usedLifelines['phone'] || this.isLocked) return;
        this.usedLifelines['phone'] = true;
        document.getElementById('life-phone').classList.add('used');
        window.soundEngine.playLifelineSound();

        const friendHint = this.currentQuestion.friendHint || 
            `Saya yakin 90% jawabannya adalah opsi ${['A', 'B', 'C', 'D'][this.currentQuestion.correct]}.`;
        
        document.getElementById('friend-dialog').innerText = `"${friendHint}"`;
        document.getElementById('modal-phone').classList.add('active');
    }

    useLifelineSwitch() {
        if (this.usedLifelines['switch'] || this.isLocked) return;
        this.usedLifelines['switch'] = true;
        document.getElementById('life-switch').classList.add('used');
        window.soundEngine.playLifelineSound();

        // Get backup question for current level
        let backup = BACKUP_QUESTIONS.find(q => q.level === this.currentLevel) || BACKUP_QUESTIONS[0];
        this.currentQuestion = backup;

        // Re-render question
        document.getElementById('question-text').innerText = this.currentQuestion.question;
        const answerBtns = document.querySelectorAll('.answer-btn');
        answerBtns.forEach((btn, idx) => {
            btn.className = 'hex-box answer-btn';
            document.getElementById(`opt-text-${idx}`).innerText = this.currentQuestion.options[idx];
        });
    }

    /* ---------------------------------------------------
       SETTINGS MODAL MANAGEMENT
       --------------------------------------------------- */
    openSettingsModal() {
        document.getElementById('setting-mode').value = this.settings.mode;
        document.getElementById('setting-symbol').value = this.settings.symbol;
        document.getElementById('setting-timer').value = this.settings.timerDuration;

        this.renderLadderEditorInputs();
        document.getElementById('modal-settings').classList.add('active');
    }

    renderLadderEditorInputs() {
        const container = document.getElementById('ladder-editor-container');
        container.innerHTML = '';

        this.settings.ladder.forEach((val, idx) => {
            const row = document.createElement('div');
            row.className = 'form-group col-6';
            row.style.display = 'inline-block';
            row.style.width = '48%';
            row.style.marginRight = idx % 2 === 0 ? '4%' : '0';

            row.innerHTML = `
                <label>Level ${idx + 1} ${idx + 1 === 5 || idx + 1 === 10 ? '(Titik Aman)' : ''}:</label>
                <input type="number" class="form-control ladder-input-val" data-idx="${idx}" value="${val}">
            `;
            container.appendChild(row);
        });
    }

    resetLadderDefaults() {
        const mode = document.getElementById('setting-mode').value;
        if (mode === 'money') {
            this.settings.ladder = [...this.defaultMoneyLadder];
            document.getElementById('setting-symbol').value = 'Rp';
        } else {
            this.settings.ladder = [...this.defaultPointsLadder];
            document.getElementById('setting-symbol').value = 'Poin';
        }
        this.renderLadderEditorInputs();
    }

    saveSettingsFromModal() {
        this.settings.mode = document.getElementById('setting-mode').value;
        this.settings.symbol = document.getElementById('setting-symbol').value || 'Rp';
        this.settings.timerDuration = parseInt(document.getElementById('setting-timer').value) || 30;

        const inputs = document.querySelectorAll('.ladder-input-val');
        inputs.forEach(inp => {
            const idx = parseInt(inp.getAttribute('data-idx'));
            this.settings.ladder[idx] = parseInt(inp.value) || 0;
        });

        this.saveSettings();
        this.closeModal('modal-settings');
        alert('Pengaturan hadiah berhasil disimpan!');
    }

    /* ---------------------------------------------------
       QUESTION BANK EDITOR (CRUD)
       --------------------------------------------------- */
    openEditorModal() {
        // Populate Level options select
        const selectLevel = document.getElementById('input-q-level');
        selectLevel.innerHTML = '';
        for (let i = 1; i <= 15; i++) {
            const opt = document.createElement('option');
            opt.value = i;
            opt.innerText = `Level ${i}`;
            selectLevel.appendChild(opt);
        }

        this.renderQuestionTable();
        document.getElementById('modal-editor').classList.add('active');
    }

    renderQuestionTable() {
        const tbody = document.getElementById('q-table-body');
        tbody.innerHTML = '';

        // Sort questions by level (Level 1 to 15)
        const sortedQuestions = [...this.questions].sort((a, b) => a.level - b.level);

        let currentGroupLevel = null;

        sortedQuestions.forEach((q) => {
            // Original index in this.questions array for accurate deletion
            const originalIndex = this.questions.indexOf(q);

            // Add Level Group Header Row
            if (q.level !== currentGroupLevel) {
                currentGroupLevel = q.level;
                const headerTr = document.createElement('tr');
                headerTr.innerHTML = `
                    <td colspan="5" style="background: rgba(0, 240, 255, 0.15); color: var(--accent-gold); font-weight: 800; font-family: 'Orbitron', sans-serif; letter-spacing: 1px; padding: 8px 14px;">
                        📌 SOAL LEVEL ${currentGroupLevel}
                    </td>
                `;
                tbody.appendChild(headerTr);
            }

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>#</td>
                <td><span style="background: rgba(255, 255, 255, 0.1); padding: 2px 8px; border-radius: 6px; font-weight: 700;">Lvl ${q.level}</span></td>
                <td>${q.question}</td>
                <td><strong style="color: var(--accent-gold);">${['A', 'B', 'C', 'D'][q.correct]}</strong>: ${q.options[q.correct]}</td>
                <td>
                    <button class="btn btn-outline" style="padding: 4px 8px; font-size: 0.75rem; color: #fca5a5; border-color: rgba(239,68,68,0.4);" onclick="window.gameInstance.deleteQuestion(${originalIndex})">🗑️ Hapus</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    }


    addNewQuestion() {
        const level = parseInt(document.getElementById('input-q-level').value);
        const text = document.getElementById('input-q-text').value.trim();
        const opt0 = document.getElementById('input-q-opt0').value.trim();
        const opt1 = document.getElementById('input-q-opt1').value.trim();
        const opt2 = document.getElementById('input-q-opt2').value.trim();
        const opt3 = document.getElementById('input-q-opt3').value.trim();
        const correct = parseInt(document.getElementById('input-q-correct').value);

        if (!text || !opt0 || !opt1 || !opt2 || !opt3) {
            alert('Semua field wajib diisi!');
            return;
        }

        const newQ = {
            level: level,
            question: text,
            options: [opt0, opt1, opt2, opt3],
            correct: correct,
            friendHint: `Menurut saya jawaban yang benar adalah opsi ${['A', 'B', 'C', 'D'][correct]}.`
        };

        this.questions.push(newQ);
        this.saveQuestions();
        document.getElementById('form-question').reset();

        alert('Soal baru berhasil ditambahkan!');
        // Switch to list tab
        document.querySelector('[data-tab="tab-list"]').click();
        this.renderQuestionTable();
    }

    deleteQuestion(idx) {
        if (confirm("Hapus soal ini dari bank soal?")) {
            this.questions.splice(idx, 1);
            this.saveQuestions();
            this.renderQuestionTable();
        }
    }
}

// Instantiate App
document.addEventListener('DOMContentLoaded', () => {
    window.gameInstance = new MillionaireGame();
});
