/* ==========================================
   WHO WANTS TO BE A MILLIONAIRE - AUDIO ENGINE
   Synthesized Web Audio API (Heart-pounding tension)
   ========================================== */

class MillionaireAudio {
    constructor() {
        this.ctx = null;
        this.enabled = true;
        this.tensionOsc = null;
        this.tensionGain = null;
        this.heartbeatTimer = null;
        this.bpm = 60;
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleAudio() {
        this.enabled = !this.enabled;
        if (!this.enabled) {
            this.stopTensionBgm();
        }
        return this.enabled;
    }

    // Play a single synthesized tone
    playTone(freq, type, duration, gainVal = 0.2) {
        if (!this.enabled) return;
        this.init();

        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

            gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) {
            console.warn("Audio error:", e);
        }
    }

    // Sound: Heartbeat thud (Berdebar-debar)
    playHeartbeat() {
        if (!this.enabled) return;
        this.init();

        try {
            // First thud
            const osc1 = this.ctx.createOscillator();
            const gain1 = this.ctx.createGain();
            osc1.type = 'sine';
            osc1.frequency.setValueAtTime(70, this.ctx.currentTime);
            osc1.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.15);
            gain1.gain.setValueAtTime(0.5, this.ctx.currentTime);
            gain1.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
            osc1.connect(gain1);
            gain1.connect(this.ctx.destination);
            osc1.start();
            osc1.stop(this.ctx.currentTime + 0.15);

            // Second thud (slightly softer, quickly after)
            setTimeout(() => {
                if (!this.enabled) return;
                const osc2 = this.ctx.createOscillator();
                const gain2 = this.ctx.createGain();
                osc2.type = 'sine';
                osc2.frequency.setValueAtTime(60, this.ctx.currentTime);
                osc2.frequency.exponentialRampToValueAtTime(25, this.ctx.currentTime + 0.12);
                gain2.gain.setValueAtTime(0.35, this.ctx.currentTime);
                gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
                osc2.connect(gain2);
                gain2.connect(this.ctx.destination);
                osc2.start();
                osc2.stop(this.ctx.currentTime + 0.12);
            }, 140);
        } catch (e) {}
    }

    // Start heart-pounding tension background loop with synth bass drone
    startTensionBgm(level = 1) {
        if (!this.enabled) return;
        this.stopTensionBgm();
        this.init();

        // Calculate heart rate BPM based on question level
        this.bpm = 60 + (level * 4); // Level 1 = 64 bpm, Level 15 = 120 bpm
        const intervalMs = (60 / this.bpm) * 1000;

        // Continuous Low Tension Synth Bass Drone
        try {
            this.droneOsc = this.ctx.createOscillator();
            this.droneGain = this.ctx.createGain();
            
            const rootFreq = 55 + (level * 2); // Pitch rises slightly per level
            this.droneOsc.type = 'sawtooth';
            this.droneOsc.frequency.setValueAtTime(rootFreq, this.ctx.currentTime);

            // Subtle gain for background ambiance
            this.droneGain.gain.setValueAtTime(0.04, this.ctx.currentTime);
            
            this.droneOsc.connect(this.droneGain);
            this.droneGain.connect(this.ctx.destination);
            this.droneOsc.start();
        } catch (e) {}

        // Heartbeat thud pulse
        this.playHeartbeat();
        this.heartbeatTimer = setInterval(() => {
            this.playHeartbeat();
        }, intervalMs);
    }

    stopTensionBgm() {
        if (this.heartbeatTimer) {
            clearInterval(this.heartbeatTimer);
            this.heartbeatTimer = null;
        }
        if (this.droneOsc) {
            try {
                this.droneGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
                setTimeout(() => {
                    if (this.droneOsc) {
                        this.droneOsc.stop();
                        this.droneOsc = null;
                    }
                }, 300);
            } catch (e) {
                this.droneOsc = null;
            }
        }
    }


    // Sound: Lock Answer (Oranye / Menunggu kepastian)
    playLockAnswer() {
        if (!this.enabled) return;
        this.init();
        this.playTone(440, 'triangle', 0.2, 0.3);
        setTimeout(() => this.playTone(554.37, 'triangle', 0.4, 0.3), 100);
    }

    // Sound: Correct Answer Fanfare
    playCorrectSound() {
        if (!this.enabled) return;
        this.stopTensionBgm();
        this.init();

        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 'sine', 0.4, 0.3);
            }, idx * 120);
        });
    }

    // Sound: Wrong Answer Buzz
    playWrongSound() {
        if (!this.enabled) return;
        this.stopTensionBgm();
        this.init();

        const notes = [300, 260, 200, 150];
        notes.forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, 'sawtooth', 0.25, 0.3);
            }, idx * 100);
        });
    }

    // Sound: Lifeline activated
    playLifelineSound() {
        if (!this.enabled) return;
        this.init();
        this.playTone(880, 'sine', 0.15, 0.2);
        setTimeout(() => this.playTone(1760, 'sine', 0.3, 0.2), 150);
    }

    // Sound: Clock Tick
    playTick() {
        if (!this.enabled) return;
        this.playTone(800, 'sine', 0.04, 0.05);
    }

    // Sound: Win Millionaire Grand Prize
    playVictoryFanfare() {
        if (!this.enabled) return;
        this.stopTensionBgm();
        this.init();

        const sequence = [
            { f: 523.25, d: 0.2 }, { f: 659.25, d: 0.2 }, { f: 783.99, d: 0.2 },
            { f: 1046.50, d: 0.6 }, { f: 880, d: 0.3 }, { f: 1046.50, d: 0.9 }
        ];

        let time = 0;
        sequence.forEach(item => {
            setTimeout(() => {
                this.playTone(item.f, 'triangle', item.d, 0.4);
            }, time);
            time += item.d * 1000 + 50;
        });
    }
}

window.soundEngine = new MillionaireAudio();
