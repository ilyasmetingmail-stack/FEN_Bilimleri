// --- SETTINGS STATE & LOCALSTORAGE ---
const DEFAULT_SETTINGS = {
  masterVolume: 80,
  sfxEnabled: true,
  musicEnabled: false,
  musicVolume: 50,
  musicType: 'drone', // 'drone', 'nebula', 'quantum', 'pulsar', 'supernova'
  particleCount: 75,
  particleSpeed: 2, // 1 to 5
  theme: 'cyan', // 'cyan', 'purple', 'green'
  difficulty: 'medium', // 'easy', 'medium', 'hard'
  username: 'Fenciler',
  perfMode: false,
  smartBoardScaling: false
};

let settings = { ...DEFAULT_SETTINGS };

// --- CACHED THEME ACCENT RGB FOR CANVAS PERFORMANCE & THEME COMPATIBILITY ---
let mCachedThemeAccentRGB = '0, 242, 254';

function updateCachedThemeAccentRGB() {
  const fallback = {
    cyan: '0, 242, 254',
    purple: '185, 0, 255',
    green: '0, 255, 136'
  };
  const activeTheme = settings.theme || 'cyan';
  mCachedThemeAccentRGB = fallback[activeTheme];
  
  try {
    const val = getComputedStyle(document.body).getPropertyValue('--theme-accent-rgb').trim();
    if (val) {
      mCachedThemeAccentRGB = val;
    }
  } catch (e) {
    // DOM not fully ready, uses fallback
  }
}


function loadSettings() {
  const saved = localStorage.getItem('fen_games_settings');
  if (saved) {
    try {
      settings = { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
    } catch (e) {
      console.warn("Could not parse settings, resetting to default.");
    }
  }
  updateCachedThemeAccentRGB();
  
  // Manually clear all leaderboards once as requested by the user
  localStorage.removeItem('fen_millionaire_leaderboard');
  localStorage.removeItem('fen_energies_leaderboard');
  localStorage.removeItem('fen_elements_leaderboard');
  
  // Apply scaling based on loaded settings
  setTimeout(updateScaling, 100);
}

function saveSettingsToStorage() {
  localStorage.setItem('fen_games_settings', JSON.stringify(settings));
}


// --- WEB AUDIO SYNTHESIZER ENGINE ---
let audioCtx = null;
let musicSynth = {
  osc1: null,
  osc2: null,
  osc3: null,
  filter: null,
  lfo: null,
  lfoGain: null,
  gainNode: null,
  intervalId: null,
  beepInterval: null,
  customNodes: [] // List of extra nodes to disconnect on stop
};

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

// Master SFX volume multiplier
function getSFXVolume() {
  return settings.sfxEnabled ? (settings.masterVolume / 100) * 0.15 : 0;
}

// Synthesize a sci-fi hover sound
function playHoverSound() {
  const vol = getSFXVolume();
  if (vol === 0) return;
  initAudio();
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(150, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(350, audioCtx.currentTime + 0.1);
  
  gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
  
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 0.1);
}

// Synthesize a sci-fi click/select sound
function playClickSound() {
  const vol = getSFXVolume();
  if (vol === 0) return;
  initAudio();
  
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc1.connect(gainNode);
  osc2.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(300, audioCtx.currentTime);
  osc1.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.12);
  
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(500, audioCtx.currentTime);
  osc2.frequency.exponentialRampToValueAtTime(1000, audioCtx.currentTime + 0.12);
  
  gainNode.gain.setValueAtTime(vol * 1.5, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
  
  osc1.start(audioCtx.currentTime);
  osc2.start(audioCtx.currentTime);
  osc1.stop(audioCtx.currentTime + 0.12);
  osc2.stop(audioCtx.currentTime + 0.12);
}

// Synthesize a retro switch/transition sound
function playSwitchSound() {
  const vol = getSFXVolume();
  if (vol === 0) return;
  initAudio();
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(700, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.3);
  
  gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
  
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 0.3);
}

// Synthesize a tick sound for wheel boundary crossing
function playTickSound() {
  const vol = getSFXVolume();
  if (vol === 0) return;
  initAudio();
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(600, audioCtx.currentTime);
  osc.frequency.setValueAtTime(450, audioCtx.currentTime + 0.02);
  
  gainNode.gain.setValueAtTime(vol * 0.45, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 0.04);
}

// Synthesize a spin/whirring sound for the wheel
function playSpinSound() {
  const vol = getSFXVolume();
  if (vol === 0) return;
  initAudio();
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(120, audioCtx.currentTime);
  osc.frequency.linearRampToValueAtTime(320, audioCtx.currentTime + 1.2);
  
  gainNode.gain.setValueAtTime(vol * 0.35, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);
  
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 1.2);
}

// Synthesize Millionaire CORRECT answer chime (C5 -> G5)
function playCorrectAnswerSound() {
  const vol = getSFXVolume();
  if (vol === 0) return;
  initAudio();
  
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
  osc1.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.15); // G5
  
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(1046.5, audioCtx.currentTime); // C6
  osc2.frequency.setValueAtTime(1567.98, audioCtx.currentTime + 0.15); // G6
  
  gain.gain.setValueAtTime(vol * 2.0, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);
  
  osc1.start(audioCtx.currentTime);
  osc2.start(audioCtx.currentTime);
  osc1.stop(audioCtx.currentTime + 0.6);
  osc2.stop(audioCtx.currentTime + 0.6);
}

// Synthesize Millionaire WRONG answer buzz
function playWrongAnswerSound() {
  const vol = getSFXVolume();
  if (vol === 0) return;
  initAudio();
  
  const osc1 = audioCtx.createOscillator();
  const osc2 = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(audioCtx.destination);
  
  osc1.type = 'sawtooth';
  osc1.frequency.setValueAtTime(130, audioCtx.currentTime);
  osc1.frequency.linearRampToValueAtTime(80, audioCtx.currentTime + 0.65);
  
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(131.5, audioCtx.currentTime);
  osc2.frequency.linearRampToValueAtTime(80.5, audioCtx.currentTime + 0.65);
  
  gain.gain.setValueAtTime(vol * 2.5, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.7);
  
  osc1.start(audioCtx.currentTime);
  osc2.start(audioCtx.currentTime);
  osc1.stop(audioCtx.currentTime + 0.7);
  osc2.stop(audioCtx.currentTime + 0.7);
}

// Dynamic Echo/Feedback Delay Loop Creator (For warm, cinematic melodies)
function createSpaceDelay(sourceNode, delayTime = 0.45, feedbackGain = 0.4) {
  const delayNode = audioCtx.createDelay(2.0);
  const feedbackNode = audioCtx.createGain();
  
  delayNode.delayTime.setValueAtTime(delayTime, audioCtx.currentTime);
  feedbackNode.gain.setValueAtTime(feedbackGain, audioCtx.currentTime);
  
  // Feedback loop routing
  sourceNode.connect(delayNode);
  delayNode.connect(feedbackNode);
  feedbackNode.connect(delayNode);
  
  // Connect delay outputs to destination or master volume node
  if (musicSynth.gainNode) {
    delayNode.connect(musicSynth.gainNode);
  } else {
    delayNode.connect(audioCtx.destination);
  }
  
  // Save for deletion cleanup
  musicSynth.customNodes.push(delayNode, feedbackNode);
  return delayNode;
}

// Synthesize Ambient Space Music (Warm cinematic chords and echoes)
function startAmbientMusic() {
  if (musicSynth.osc1) return; // Already running
  initAudio();

  // 1. Gain Node for Music Volume Control
  musicSynth.gainNode = audioCtx.createGain();
  updateMusicVolumeNode();
  musicSynth.gainNode.connect(audioCtx.destination);

  const type = settings.musicType;

  if (type === 'drone') {
    // Kozmik Uğultu (Sakin Drone - Filtered soft hum + slow sweeps)
    musicSynth.filter = audioCtx.createBiquadFilter();
    musicSynth.filter.type = 'lowpass';
    musicSynth.filter.frequency.setValueAtTime(120, audioCtx.currentTime);
    musicSynth.filter.connect(musicSynth.gainNode);
    
    // Add lush space echoes
    createSpaceDelay(musicSynth.filter, 0.65, 0.32);

    musicSynth.osc1 = audioCtx.createOscillator();
    musicSynth.osc1.type = 'sine';
    musicSynth.osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // A1
    musicSynth.osc1.connect(musicSynth.filter);
    musicSynth.osc1.start();

    musicSynth.osc2 = audioCtx.createOscillator();
    musicSynth.osc2.type = 'triangle';
    musicSynth.osc2.frequency.setValueAtTime(82.41, audioCtx.currentTime); // E2
    musicSynth.osc2.connect(musicSynth.filter);
    musicSynth.osc2.start();

    // Slow LFO sweeping filter
    musicSynth.lfo = audioCtx.createOscillator();
    musicSynth.lfo.type = 'sine';
    musicSynth.lfo.frequency.setValueAtTime(0.04, audioCtx.currentTime);
    
    musicSynth.lfoGain = audioCtx.createGain();
    musicSynth.lfoGain.gain.setValueAtTime(30, audioCtx.currentTime);
    musicSynth.lfo.connect(musicSynth.lfoGain);
    musicSynth.lfoGain.connect(musicSynth.filter.frequency);
    musicSynth.lfo.start();

  } else if (type === 'nebula') {
    // Nebula Ezgisi (Space Hum + Ambient Piano Arpeggios)
    musicSynth.filter = audioCtx.createBiquadFilter();
    musicSynth.filter.type = 'lowpass';
    musicSynth.filter.frequency.setValueAtTime(150, audioCtx.currentTime);
    musicSynth.filter.connect(musicSynth.gainNode);

    musicSynth.osc1 = audioCtx.createOscillator();
    musicSynth.osc1.type = 'sine';
    musicSynth.osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // A1
    musicSynth.osc1.connect(musicSynth.filter);
    musicSynth.osc1.start();

    musicSynth.osc2 = audioCtx.createOscillator();
    musicSynth.osc2.type = 'sine';
    musicSynth.osc2.frequency.setValueAtTime(110, audioCtx.currentTime); // A2
    musicSynth.osc2.connect(musicSynth.filter);
    musicSynth.osc2.start();

    // Trigger floating chords with warm echoes
    musicSynth.intervalId = setInterval(() => {
      if (!settings.musicEnabled) return;
      playNebulaPianoNotes();
    }, 5500);

  } else if (type === 'quantum') {
    // Kuantum Harmonisi (Pulsing warm fifths pads)
    musicSynth.filter = audioCtx.createBiquadFilter();
    musicSynth.filter.type = 'lowpass';
    musicSynth.filter.frequency.setValueAtTime(140, audioCtx.currentTime);
    musicSynth.filter.connect(musicSynth.gainNode);
    
    // Add lush space echoes
    createSpaceDelay(musicSynth.filter, 0.8, 0.28);

    musicSynth.osc1 = audioCtx.createOscillator();
    musicSynth.osc1.type = 'sine';
    musicSynth.osc1.frequency.setValueAtTime(65.41, audioCtx.currentTime); // C2
    musicSynth.osc1.connect(musicSynth.filter);
    musicSynth.osc1.start();

    musicSynth.osc2 = audioCtx.createOscillator();
    musicSynth.osc2.type = 'triangle';
    musicSynth.osc2.frequency.setValueAtTime(98.0, audioCtx.currentTime); // G2
    musicSynth.osc2.connect(musicSynth.filter);
    musicSynth.osc2.start();

    musicSynth.osc3 = audioCtx.createOscillator();
    musicSynth.osc3.type = 'sine';
    musicSynth.osc3.frequency.setValueAtTime(130.81, audioCtx.currentTime); // C3
    musicSynth.osc3.connect(musicSynth.filter);
    musicSynth.osc3.start();

    // Slow swell modulator (0.15Hz LFO)
    musicSynth.lfo = audioCtx.createOscillator();
    musicSynth.lfo.type = 'sine';
    musicSynth.lfo.frequency.setValueAtTime(0.15, audioCtx.currentTime);
    
    musicSynth.lfoGain = audioCtx.createGain();
    musicSynth.lfoGain.gain.setValueAtTime(0.04, audioCtx.currentTime);
    musicSynth.lfo.connect(musicSynth.lfoGain);
    musicSynth.lfoGain.connect(musicSynth.gainNode.gain);
    musicSynth.lfo.start();

  } else if (type === 'pulsar') {
    // Pulsar Ritmi (Heartbeat + Echoing high pings)
    musicSynth.filter = audioCtx.createBiquadFilter();
    musicSynth.filter.type = 'lowpass';
    musicSynth.filter.frequency.setValueAtTime(150, audioCtx.currentTime);
    musicSynth.filter.connect(musicSynth.gainNode);

    musicSynth.osc1 = audioCtx.createOscillator();
    musicSynth.osc1.type = 'sine';
    musicSynth.osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // A1
    musicSynth.osc1.connect(musicSynth.filter);
    musicSynth.osc1.start();

    // Rhythmic LFO modulating volume for soft heartbeat pulse
    musicSynth.lfo = audioCtx.createOscillator();
    musicSynth.lfo.type = 'sine';
    musicSynth.lfo.frequency.setValueAtTime(1.1, audioCtx.currentTime); // 1.1Hz heartbeat
    
    musicSynth.lfoGain = audioCtx.createGain();
    musicSynth.lfoGain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    musicSynth.lfo.connect(musicSynth.lfoGain);
    musicSynth.lfoGain.connect(musicSynth.gainNode.gain);
    musicSynth.lfo.start();

    // Trigger high echo pings
    musicSynth.intervalId = setInterval(() => {
      if (!settings.musicEnabled) return;
      playPulsarPing();
    }, 2800);

  } else if (type === 'supernova') {
    // Süpernova Yankıları (Resonant space waves)
    musicSynth.filter = audioCtx.createBiquadFilter();
    musicSynth.filter.type = 'lowpass';
    musicSynth.filter.frequency.setValueAtTime(160, audioCtx.currentTime);
    musicSynth.filter.Q.setValueAtTime(6, audioCtx.currentTime);
    musicSynth.filter.connect(musicSynth.gainNode);
    
    // Add lush space echoes
    createSpaceDelay(musicSynth.filter, 0.75, 0.35);

    musicSynth.osc1 = audioCtx.createOscillator();
    musicSynth.osc1.type = 'triangle';
    musicSynth.osc1.frequency.setValueAtTime(73.42, audioCtx.currentTime); // D2
    musicSynth.osc1.connect(musicSynth.filter);
    musicSynth.osc1.start();

    musicSynth.osc2 = audioCtx.createOscillator();
    musicSynth.osc2.type = 'sine';
    musicSynth.osc2.frequency.setValueAtTime(110.0, audioCtx.currentTime); // A2
    musicSynth.osc2.detune.setValueAtTime(10, audioCtx.currentTime);
    musicSynth.osc2.connect(musicSynth.filter);
    musicSynth.osc2.start();

    // Slow sweeping LFO modulating cutoff to simulate solar wind
    musicSynth.lfo = audioCtx.createOscillator();
    musicSynth.lfo.type = 'sine';
    musicSynth.lfo.frequency.setValueAtTime(0.05, audioCtx.currentTime);

    musicSynth.lfoGain = audioCtx.createGain();
    musicSynth.lfoGain.gain.setValueAtTime(50, audioCtx.currentTime);
    musicSynth.lfo.connect(musicSynth.lfoGain);
    musicSynth.lfoGain.connect(musicSynth.filter.frequency);
    musicSynth.lfo.start();
  }

  // Periodic random space beeps (only on non-rhythmic tracks)
  if (type !== 'pulsar' && type !== 'nebula') {
    musicSynth.beepInterval = setInterval(() => {
      if (!settings.musicEnabled) return;
      playSpaceBeep();
    }, 8000);
  }
}

function stopAmbientMusic() {
  if (musicSynth.osc1) {
    try {
      musicSynth.osc1.stop();
      if (musicSynth.osc2) musicSynth.osc2.stop();
      if (musicSynth.osc3) musicSynth.osc3.stop();
      if (musicSynth.lfo) musicSynth.lfo.stop();
      
      musicSynth.osc1.disconnect();
      if (musicSynth.osc2) musicSynth.osc2.disconnect();
      if (musicSynth.osc3) musicSynth.osc3.disconnect();
      if (musicSynth.lfo) musicSynth.lfo.disconnect();
      if (musicSynth.lfoGain) musicSynth.lfoGain.disconnect();
      if (musicSynth.filter) musicSynth.filter.disconnect();
      musicSynth.gainNode.disconnect();
    } catch (e) {
      // safe guard
    }
    
    // Cleanup delay nodes
    musicSynth.customNodes.forEach(node => {
      try { node.disconnect(); } catch (err) {}
    });
    musicSynth.customNodes = [];

    musicSynth.osc1 = null;
    musicSynth.osc2 = null;
    musicSynth.osc3 = null;
    musicSynth.lfo = null;
    musicSynth.filter = null;
    musicSynth.gainNode = null;
  }
  if (musicSynth.intervalId) {
    clearInterval(musicSynth.intervalId);
    musicSynth.intervalId = null;
  }
  if (musicSynth.beepInterval) {
    clearInterval(musicSynth.beepInterval);
    musicSynth.beepInterval = null;
  }
}

function restartAmbientMusic() {
  if (settings.musicEnabled) {
    stopAmbientMusic();
    startAmbientMusic();
  }
}

function updateMusicVolumeNode() {
  if (musicSynth.gainNode) {
    const vol = (settings.musicVolume / 100) * (settings.masterVolume / 100) * 0.22;
    musicSynth.gainNode.gain.setTargetAtTime(vol, audioCtx.currentTime, 0.1);
  }
}

// Nebula Piano: Warm echoing pentatonic melodies
function playNebulaPianoNotes() {
  initAudio();
  const notes = [220, 261.63, 293.66, 329.63, 392.00, 440, 523.25]; // A3, C4, D4, E4, G4, A4, C5
  // Pick 3 notes to play sequentially
  const speed = 0.35;
  const vol = (settings.musicVolume / 100) * (settings.masterVolume / 100) * 0.04;
  
  for (let i = 0; i < 3; i++) {
    const timeOffset = audioCtx.currentTime + (i * speed);
    const noteFreq = notes[Math.floor(Math.random() * notes.length)];
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(musicSynth.gainNode);
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(noteFreq, timeOffset);
    
    gainNode.gain.setValueAtTime(0, timeOffset);
    gainNode.gain.linearRampToValueAtTime(vol, timeOffset + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, timeOffset + 2.5);
    
    // Add delay/echo to each note
    createSpaceDelay(gainNode, 0.4, 0.45);
    
    osc.start(timeOffset);
    osc.stop(timeOffset + 2.6);
  }
}

// Pulsar Ping: High echoes pinging in rhythm
function playPulsarPing() {
  initAudio();
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.connect(gainNode);
  gainNode.connect(musicSynth.gainNode);
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 ping
  
  const vol = (settings.musicVolume / 100) * (settings.masterVolume / 100) * 0.02;
  gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.8);
  
  // Echo routing
  createSpaceDelay(gainNode, 0.5, 0.5);
  
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 0.9);
}

function playSpaceBeep() {
  initAudio();
  const notes = [440, 523.25, 587.33, 659.25, 783.99, 880];
  const randomFreq = notes[Math.floor(Math.random() * notes.length)];
  
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.connect(gainNode);
  gainNode.connect(musicSynth.gainNode);
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(randomFreq, audioCtx.currentTime);
  
  const vol = (settings.musicVolume / 100) * (settings.masterVolume / 100) * 0.02;
  gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(vol, audioCtx.currentTime + 0.5);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 3.0);
  
  createSpaceDelay(gainNode, 0.6, 0.35);
  
  osc.start(audioCtx.currentTime);
  osc.stop(audioCtx.currentTime + 3.1);
}


// --- PARTICLE BACKGROUND ENGINE ---
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
let mouse = { x: null, y: null, radius: 150 };

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function updateScaling() {
  if (settings.smartBoardScaling) {
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    
    // Normal design dimensions
    const targetWidth = 1240;
    const targetHeight = 900;
    
    const scaleX = vw / targetWidth;
    const scaleY = vh / targetHeight;
    
    let scale = Math.min(scaleX, scaleY);
    
    if (scale > 1.2) scale = 1.2;
    if (scale < 0.3) scale = 0.3;
    
    document.body.style.zoom = scale;
    
    const bgCanvas = document.getElementById('bg-canvas');
    if (bgCanvas) {
      bgCanvas.style.zoom = 1 / scale;
    }
  } else {
    document.body.style.zoom = '';
    const bgCanvas = document.getElementById('bg-canvas');
    if (bgCanvas) {
      bgCanvas.style.zoom = '';
    }
  }
}

class Particle {
  constructor() {
    this.reset(true);
  }

  reset(randomizePos = false) {
    this.x = randomizePos ? Math.random() * canvas.width : (Math.random() > 0.5 ? 0 : canvas.width);
    this.y = randomizePos ? Math.random() * canvas.height : Math.random() * canvas.height;
    
    const baseSpeed = 0.15 + (settings.particleSpeed * 0.12);
    this.vx = (Math.random() - 0.5) * baseSpeed;
    this.vy = (Math.random() - 0.5) * baseSpeed;
    this.radius = Math.random() * 2.5 + 1;
    this.color = Math.random() > 0.5 ? `rgba(${mCachedThemeAccentRGB}, 0.4)` : 'rgba(185, 0, 255, 0.4)';
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

    if (mouse.x !== null && mouse.y !== null && !settings.perfMode) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < mouse.radius) {
        const force = (mouse.radius - dist) / mouse.radius;
        const angle = Math.atan2(dy, dx);
        this.x += Math.cos(angle) * force * 1.5;
        this.y += Math.sin(angle) * force * 1.5;
      }
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    if (!settings.perfMode) {
      ctx.shadowBlur = 6;
      ctx.shadowColor = this.color;
    }
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

function adjustParticleCount() {
  const currentCount = particles.length;
  const targetCount = settings.particleCount;
  
  if (currentCount < targetCount) {
    for (let i = currentCount; i < targetCount; i++) {
      particles.push(new Particle());
    }
  } else if (currentCount > targetCount) {
    particles.splice(targetCount);
  }
}

function updateParticleSpeeds() {
  particles.forEach(p => {
    const baseSpeed = 0.15 + (settings.particleSpeed * 0.12);
    const angle = Math.atan2(p.vy, p.vx);
    p.vx = Math.cos(angle) * baseSpeed;
    p.vy = Math.sin(angle) * baseSpeed;
  });
}

function drawConnections() {
  if (settings.perfMode) return;

  const maxDistance = 120;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < maxDistance) {
        const alpha = (1 - dist / maxDistance) * 0.15;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(${mCachedThemeAccentRGB}, ${alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    if (mouse.x !== null && mouse.y !== null) {
      const dx = particles[i].x - mouse.x;
      const dy = particles[i].y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < mouse.radius) {
        const alpha = (1 - dist / mouse.radius) * 0.25;
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(185, 0, 255, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  drawConnections();
  requestAnimationFrame(animate);
}

// Set up Canvas listeners
window.addEventListener('resize', () => {
  resizeCanvas();
  adjustParticleCount();
  updateScaling();
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener('mouseleave', () => {
  mouse.x = null;
  mouse.y = null;
});


// --- GAME STATE VARIABLES ---
let mCurrentLevel = 1;      // Level 1 to 15
let mCurrentQuestion = null; // Active question object
let mGameActive = false;
let mTimerCount = 30;
let mTimerInterval = null;
let mLockInput = false;      // Input safety during correct/wrong highlighting
let mUsedJokers = { fifty: false, phone: false, audience: false, double: false };
let mDoubleAnswerActive = false;
let mPhoneTimerCount = 30;
let mPhoneTimerInterval = null;
let mActiveVoteOption = "A";


// --- GLOBAL WHEEL OF FORTUNE STATE ---
let gSkipIntroPanels = true;
let isSpinning = false;
let currentWheelAngle = 0;
let selectedGame = null;
let wheelAnimId = null;

// --- SCREEN SWITCH ROUTING ENGINE ---
const screens = document.querySelectorAll('.screen');
const gameCards = document.querySelectorAll('.game-card');
const backButtons = document.querySelectorAll('.back-btn');
const playAgainButtons = document.querySelectorAll('.game-content-placeholder .play-btn');

function switchScreen(targetScreenId) {
  playSwitchSound();
  
  // Safety reset for Millionaire, Energies & Elements Games if exit screen
  if (targetScreenId === 'main-menu-screen') {
    endMillionaireGame();
    endEnergiesGame(false);
    endElementsGame(false);
    
    // Reset Wheel and card highlight states
    resetWheelState();
  }
  
  screens.forEach(screen => {
    if (screen.id === targetScreenId) {
      screen.style.display = 'flex';
      setTimeout(() => {
        screen.classList.add('active');
        // If entering game screens, show name panels first!
        if (targetScreenId === 'millionaire-screen') {
          if (gSkipIntroPanels) {
            if (mIntroPanel) mIntroPanel.classList.remove('active');
            startMillionaireGameInternal();
          } else {
            showIntroNamePanel();
          }
        } else if (targetScreenId === 'energies-screen') {
          if (gSkipIntroPanels) {
            if (eIntroPanel) eIntroPanel.classList.remove('active');
            startEnergiesGameInternal();
          } else {
            showEnergiesIntroPanel();
          }
        } else if (targetScreenId === 'elements-screen') {
          if (gSkipIntroPanels) {
            if (elIntroPanel) elIntroPanel.classList.remove('active');
            startElementsGameInternal();
          } else {
            showElementsIntroPanel();
          }
        }
      }, 50);
    } else {
      screen.classList.remove('active');
      setTimeout(() => {
        screen.style.display = 'none';
      }, 500);
    }
  });
}

// Game cards click triggers
gameCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    if (!card.classList.contains('card-disabled')) {
      playHoverSound();
    }
  });
  
  card.addEventListener('click', () => {
    if (isSpinning) return;
    
    const game = card.getAttribute('data-game');
    
    // If a game is selected and this card is the selected one, launch it!
    if (selectedGame) {
      if (selectedGame === game) {
        playClickSound();
        switchScreen(`${game}-screen`);
      }
      return;
    }
    
    // If no game is selected, clicking any card starts the wheel spin!
    playClickSound();
    spinWheel();
  });
});

// --- WHEEL OF FORTUNE CORE LOGIC ---
function getGameAtAngle(angle) {
  // Normalize angle to [0, 360)
  let normAngle = (-90 - angle) % 360;
  if (normAngle < 0) normAngle += 360;
  
  const sliceIndex = Math.floor(normAngle / 40) % 9;
  
  // Mapping index to game:
  // 0, 3, 6 -> Fenci ('millionaire')
  // 1, 4, 7 -> Enerji ('energies')
  // 2, 5, 8 -> Bileşik ('elements')
  if (sliceIndex === 0 || sliceIndex === 3 || sliceIndex === 6) {
    return 'millionaire';
  } else if (sliceIndex === 1 || sliceIndex === 4 || sliceIndex === 7) {
    return 'energies';
  } else {
    return 'elements';
  }
}

function highlightGameCard(game) {
  gameCards.forEach(card => {
    const cardGame = card.getAttribute('data-game');
    if (cardGame === game) {
      card.classList.add('glow-active');
      card.classList.remove('card-disabled');
    } else {
      card.classList.remove('glow-active');
      card.classList.add('card-disabled');
    }
  });
}

function finalizeSelection(game) {
  selectedGame = game;
  highlightGameCard(game);
  
  // Update play buttons on menu cards
  gameCards.forEach(card => {
    const cardGame = card.getAttribute('data-game');
    const btn = card.querySelector('.play-btn');
    if (cardGame === game) {
      if (btn) btn.textContent = 'BAŞLAT! 🚀';
    } else {
      if (btn) btn.textContent = 'Kilitli 🔒';
    }
  });
  
  const spinBtn = document.getElementById('wheel-spin-btn');
  if (spinBtn) {
    spinBtn.textContent = 'TEKRAR ÇEVİR 🔄';
    spinBtn.style.pointerEvents = 'all';
    spinBtn.style.opacity = '1';
  }
  
  const launchBtn = document.getElementById('wheel-play-btn');
  if (launchBtn) {
    let gameTitle = "Oyunu";
    if (game === 'millionaire') gameTitle = "Kim Fenci Olmak İster";
    else if (game === 'energies') gameTitle = "Türlü Türlü Enerjiler";
    else if (game === 'elements') gameTitle = "Elementleri Birleştir";
    
    launchBtn.textContent = `${gameTitle} Başlat! 🚀`;
    launchBtn.style.display = 'inline-block';
  }
}

function resetWheelState() {
  selectedGame = null;
  const launchBtn = document.getElementById('wheel-play-btn');
  if (launchBtn) launchBtn.style.display = 'none';
  
  const spinBtn = document.getElementById('wheel-spin-btn');
  if (spinBtn) {
    spinBtn.textContent = 'ÇARKI ÇEVİR';
    spinBtn.style.pointerEvents = 'all';
    spinBtn.style.opacity = '1';
  }
  
  gameCards.forEach(card => {
    card.classList.remove('glow-active');
    card.classList.add('card-disabled');
    
    const btn = card.querySelector('.play-btn');
    if (btn) btn.textContent = 'Çevir';
  });
}

function spinWheel() {
  if (isSpinning) return;
  isSpinning = true;
  selectedGame = null;
  
  const launchBtn = document.getElementById('wheel-play-btn');
  if (launchBtn) launchBtn.style.display = 'none';
  
  const spinBtn = document.getElementById('wheel-spin-btn');
  if (spinBtn) {
    spinBtn.textContent = 'DÖNÜYOR...';
    spinBtn.style.pointerEvents = 'none';
    spinBtn.style.opacity = '0.6';
  }
  
  playSpinSound();
  
  const games = ['millionaire', 'energies', 'elements'];
  const targetGame = games[Math.floor(Math.random() * games.length)];
  
  let targetAngleOffset = 0;
  const offsets = {
    millionaire: [10, 130, 250],
    energies: [90, 210, 330],
    elements: [50, 170, 290]
  };
  const possibleOffsets = offsets[targetGame];
  targetAngleOffset = possibleOffsets[Math.floor(Math.random() * possibleOffsets.length)];
  
  const minRotations = 4;
  const maxRotations = 6;
  const rotations = Math.floor(minRotations + Math.random() * (maxRotations - minRotations + 1));
  const startAngle = currentWheelAngle % 360;
  const totalSpin = rotations * 360 + (targetAngleOffset - startAngle);
  const targetAngle = currentWheelAngle + totalSpin;
  
  const duration = 4000;
  const startTime = performance.now();
  
  let lastTickGame = getGameAtAngle(startAngle);
  
  function animate(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    const ease = 1 - Math.pow(1 - progress, 3);
    const angle = startAngle + totalSpin * ease;
    currentWheelAngle = angle;
    
    const svg = document.getElementById('wheel-svg');
    if (svg) {
      svg.style.transform = `rotate(${angle}deg)`;
    }
    
    const currentGame = getGameAtAngle(angle);
    highlightGameCard(currentGame);
    
    if (currentGame !== lastTickGame) {
      playTickSound();
      lastTickGame = currentGame;
    }
    
    if (progress < 1) {
      wheelAnimId = requestAnimationFrame(animate);
    } else {
      isSpinning = false;
      finalizeSelection(targetGame);
    }
  }
  
  wheelAnimId = requestAnimationFrame(animate);
}

// Back buttons
backButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-target');
    switchScreen(target);
  });
});

// Inner buttons (inside placeholders)
playAgainButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-target');
    switchScreen(target);
  });
});


// --- MILLIONAIRE GAME ENGINE LOGIC ---
const mQuestionText = document.getElementById('m-question-text');
const mAnswerBtns = document.querySelectorAll('.m-answer-btn');
const mLadderSteps = document.querySelectorAll('.ladder-step');
const mTimerText = document.getElementById('m-timer-counter');
const mTimerWrapper = document.getElementById('m-timer-wrapper');

// Overlays
const mIntroPanel = document.getElementById('m-intro-panel');
const mPlayerNameInput = document.getElementById('m-player-name-input');
const mStartBtn = document.getElementById('m-start-btn');

const mGameoverPanel = document.getElementById('m-gameover-panel');
const mGameoverTitle = document.getElementById('m-gameover-title');
const mGameoverMessage = document.getElementById('m-gameover-message');
const mLeaderboardBody = document.getElementById('leaderboard-body');
const mRestartBtn = document.getElementById('m-restart-btn');
const mExitBtn = document.getElementById('m-exit-btn');
const mCashoutBtn = document.getElementById('m-cashout-btn');

const welcomeText = document.getElementById('menu-welcome-text');

// Show the username entry dialog
function showIntroNamePanel() {
  mGameActive = false;
  mLockInput = true;
  clearInterval(mTimerInterval);
  
  mIntroPanel.classList.add('active');
  mGameoverPanel.classList.remove('active');
  
  // Seed name input field
  mPlayerNameInput.value = settings.username;
}

// Start button trigger inside Name Dialog
mStartBtn.addEventListener('click', () => {
  const enteredName = mPlayerNameInput.value.trim();
  if (enteredName) {
    settings.username = enteredName;
    saveSettingsToStorage();
    welcomeText.textContent = `Hoş geldin, ${settings.username}! Zihnini zorla, elementleri birleştir ve enerjiyi keşfet!`;
  }
  
  playClickSound();
  mIntroPanel.classList.remove('active');
  startMillionaireGameInternal();
});

function startMillionaireGameInternal() {
  mCurrentLevel = 1;
  mGameActive = true;
  mLockInput = false;
  
  mUsedJokers = { fifty: false, phone: false, audience: false, double: false };
  mDoubleAnswerActive = false;
  
  const doubleBanner = document.getElementById('m-double-active-banner');
  if (doubleBanner) doubleBanner.classList.add('hidden');
  
  clearInterval(mPhoneTimerInterval);
  mPhoneTimerInterval = null;
  const phoneWrapper = document.getElementById('m-phone-timer-wrapper');
  if (phoneWrapper) phoneWrapper.classList.add('hidden');
  const audResults = document.getElementById('m-audience-results');
  if (audResults) audResults.classList.add('hidden');
  
  // Reset all jokers cross lines
  document.querySelectorAll('.m-joker').forEach(joker => {
    joker.classList.remove('used');
  });

  loadLevelQuestion();
}

function endMillionaireGame() {
  mGameActive = false;
  mLockInput = false;
  clearInterval(mTimerInterval);
  clearInterval(mPhoneTimerInterval);
  mPhoneTimerInterval = null;
}

function loadLevelQuestion() {
  if (!mGameActive) return;

  mLockInput = false;

  const audResults = document.getElementById('m-audience-results');
  if (audResults) audResults.classList.add('hidden');
  
  const doubleBanner = document.getElementById('m-double-active-banner');
  if (doubleBanner) doubleBanner.classList.add('hidden');

  // Retrieve current level question list
  const questionPool = QUESTION_DATABASE[mCurrentLevel];
  if (!questionPool || questionPool.length === 0) {
    console.error(`Question pool for level ${mCurrentLevel} is empty.`);
    return;
  }

  // Pick a random question from this pool (1 of 10)
  const randomIndex = Math.floor(Math.random() * questionPool.length);
  mCurrentQuestion = questionPool[randomIndex];

  // Write content to HTML
  mQuestionText.textContent = mCurrentQuestion.q;
  for (let i = 0; i < 4; i++) {
    const valSpan = document.getElementById(`ans-${i}`);
    if (valSpan) {
      valSpan.textContent = mCurrentQuestion.options[i];
    }
    // Clean old flash classes and restore interaction state
    mAnswerBtns[i].classList.remove('correct-flash', 'incorrect-flash');
    mAnswerBtns[i].style.pointerEvents = 'auto';
    mAnswerBtns[i].style.opacity = '1';
  }

  // Double Answer Joker only appears at level 10+
  const doubleJokerBtn = document.getElementById('joker-double');
  if (doubleJokerBtn) {
    if (mCurrentLevel >= 10) {
      doubleJokerBtn.style.display = 'flex';
    } else {
      doubleJokerBtn.style.display = 'none';
    }
  }

  // Update Money Ladder display classes
  mLadderSteps.forEach(step => {
    step.classList.remove('active');
    const lvlNum = parseInt(step.getAttribute('data-level'));
    if (lvlNum === mCurrentLevel) {
      step.classList.add('active');
      step.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // SMART TIMER RULES:
  // Levels 1-10: 30s timer active.
  // Levels 11-15 (insanely hard): No timer, timer hidden.
  if (mCurrentLevel <= 10) {
    mTimerWrapper.classList.remove('hidden');
    mTimerCount = 30;
    mTimerText.textContent = mTimerCount;
    startQuestionTimer();
  } else {
    mTimerWrapper.classList.add('hidden');
    clearInterval(mTimerInterval);
  }
}

function startQuestionTimer() {
  clearInterval(mTimerInterval);
  updateTimerSVG(mTimerCount);
  mTimerText.classList.remove('timer-low');

  mTimerInterval = setInterval(() => {
    if (!mGameActive || mLockInput) return;
    
    mTimerCount--;
    mTimerText.textContent = mTimerCount;
    updateTimerSVG(mTimerCount);
    
    if (mTimerCount <= 5) {
      mTimerText.classList.add('timer-low');
    } else {
      mTimerText.classList.remove('timer-low');
    }

    if (mTimerCount <= 0) {
      clearInterval(mTimerInterval);
      mLockInput = true;
      playWrongAnswerSound();
      
      // Auto highlight correct answer in green
      mAnswerBtns[mCurrentQuestion.answer].classList.add('correct-flash');
      
      // Timer runout is a loss. Calculate drop-back prize
      setTimeout(() => {
        const dropPrize = calculateDropBackPrize(mCurrentLevel);
        saveScoreAndShowLeaderboard(dropPrize, "Elendi");
      }, 1500);
    }
  }, 1000);
}

// Draw the circle timer SVG offset
function updateTimerSVG(count) {
  const circle = document.querySelector('.timer-ring-circle');
  if (circle) {
    const perimeter = 2 * Math.PI * 22; // 138.2
    const offset = perimeter - (count / 30) * perimeter;
    circle.style.strokeDashoffset = offset;
  }
}

// Convert level to prize money string
function getLevelPrizeString(lvl) {
  const prizeMap = {
    0: "0 ₺",
    1: "100 ₺",
    2: "300 ₺",
    3: "500 ₺",
    4: "1.000 ₺",
    5: "2.000 ₺",
    6: "3.000 ₺",
    7: "5.000 ₺",
    8: "7.500 ₺",
    9: "15.000 ₺",
    10: "30.000 ₺",
    11: "60.000 ₺",
    12: "125.000 ₺",
    13: "250.000 ₺",
    14: "500.000 ₺",
    15: "1.000.000 ₺"
  };
  return prizeMap[lvl] || "0 ₺";
}

function calculateDropBackPrize(lvl) {
  // Drop back to last milestone baraj passed:
  // Milestones: level 5 (2.000 TL), level 10 (30.000 TL)
  if (lvl <= 5) return 0;
  if (lvl > 5 && lvl <= 10) return 2000;
  return 30000; // Passed level 10, dropped back to 30k
}

// Handle selected option clicks
mAnswerBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (!mGameActive || mLockInput) return;

    // Safety check: clear phone timer if active on click
    if (mPhoneTimerInterval) {
      clearInterval(mPhoneTimerInterval);
      mPhoneTimerInterval = null;
      const phoneWrapper = document.getElementById('m-phone-timer-wrapper');
      if (phoneWrapper) phoneWrapper.classList.add('hidden');
    }

    const selectedIdx = parseInt(btn.getAttribute('data-index'));
    
    if (selectedIdx === mCurrentQuestion.answer) {
      // CORRECT
      mLockInput = true;
      clearInterval(mTimerInterval);
      mTimerText.classList.remove('timer-low');
      mDoubleAnswerActive = false; // Reset double answer if correct
      
      const doubleBanner = document.getElementById('m-double-active-banner');
      if (doubleBanner) doubleBanner.classList.add('hidden');
      
      playCorrectAnswerSound();
      btn.classList.add('correct-flash');
      
      // Wait 1.5 seconds before loading next question
      setTimeout(() => {
        if (mCurrentLevel < 15) {
          mCurrentLevel++;
          loadLevelQuestion();
        } else {
          // WON 1.000.000 TL!
          saveScoreAndShowLeaderboard(1000000, "Kazandı");
        }
      }, 1500);
      
    } else {
      // WRONG
      if (mDoubleAnswerActive) {
        // Double Answer Joker is active: play wrong sound, highlight, and disable this option, but let them continue!
        playWrongAnswerSound();
        btn.classList.add('incorrect-flash');
        btn.style.pointerEvents = 'none';
        mDoubleAnswerActive = false; // Spent the extra life
        
        const doubleBanner = document.getElementById('m-double-active-banner');
        if (doubleBanner) doubleBanner.classList.add('hidden');
        
        // DO NOT lock input or end game, player can pick another choice
      } else {
        // Normal Wrong Answer: game over
        mLockInput = true;
        clearInterval(mTimerInterval);
        mTimerText.classList.remove('timer-low');
        
        const doubleBanner = document.getElementById('m-double-active-banner');
        if (doubleBanner) doubleBanner.classList.add('hidden');
        
        playWrongAnswerSound();
        btn.classList.add('incorrect-flash');
        mAnswerBtns[mCurrentQuestion.answer].classList.add('correct-flash');
        
        // Wait 1.8 seconds before showing Leaderboard
        setTimeout(() => {
          const dropPrize = calculateDropBackPrize(mCurrentLevel);
          saveScoreAndShowLeaderboard(dropPrize, "Elendi");
        }, 1800);
      }
    }
  });
});

// Cash Out ("Çekil") Button Trigger
mCashoutBtn.addEventListener('click', () => {
  if (!mGameActive || mLockInput) return;
  
  playClickSound();
  mLockInput = true;
  clearInterval(mTimerInterval);
  
  // Clear phone timer if active on cashout
  if (mPhoneTimerInterval) {
    clearInterval(mPhoneTimerInterval);
    mPhoneTimerInterval = null;
    const phoneWrapper = document.getElementById('m-phone-timer-wrapper');
    if (phoneWrapper) phoneWrapper.classList.add('hidden');
  }
  
  // Hide double answer active banner
  const doubleBanner = document.getElementById('m-double-active-banner');
  if (doubleBanner) doubleBanner.classList.add('hidden');
  
  // Walks away with last completed level's money
  const cashOutLevel = mCurrentLevel - 1;
  const wonPrizeValue = cashOutLevel > 0 ? getLevelPrizeNumeric(cashOutLevel) : 0;
  
  saveScoreAndShowLeaderboard(wonPrizeValue, "Çekildi");
});

function getLevelPrizeNumeric(lvl) {
  const numericPrizeMap = {
    0: 0, 1: 100, 2: 300, 3: 500, 4: 1000, 5: 2000, 6: 3000, 7: 5000,
    8: 7500, 9: 15000, 10: 30000, 11: 60000, 12: 125000, 13: 250000,
    14: 500000, 15: 1000000
  };
  return numericPrizeMap[lvl] || 0;
}

// Leaderboard Database Logic (localstorage)
function getLeaderboard() {
  const saved = localStorage.getItem('fen_games_leaderboard');
  if (saved) {
    try {
      let parsed = JSON.parse(saved);
      // Filter out any mock scores that might have been saved before
      parsed = parsed.filter(item => item.name !== "Prof. Aylin" && item.name !== "Dr. Caner" && item.name !== "Fenci Emre");
      return parsed;
    } catch(e) {}
  }
  return [];
}

function saveScoreAndShowLeaderboard(earnedMoney, statusStr) {
  mGameActive = false;
  
  const formattedDate = new Date().toLocaleDateString('tr-TR');
  const scores = getLeaderboard();
  
  // Add new player record
  const currentRecord = {
    name: settings.username,
    score: earnedMoney,
    date: formattedDate,
    status: statusStr,
    currentPlayer: true // highlight tag
  };
  
  scores.push(currentRecord);
  
  // Sort highscores descending
  scores.sort((a, b) => b.score - a.score);
  
  // Cap at top 8 records
  const topScores = scores.slice(0, 8);
  localStorage.setItem('fen_games_leaderboard', JSON.stringify(topScores));
  
  // Render Leaderboard overlay HTML
  mGameoverTitle.textContent = statusStr === "Kazandı" ? "🏆 BÜYÜK BAŞARI! 🏆" : (statusStr === "Çekildi" ? "🏳️ Çekildiniz" : "💥 Elendiniz!");
  mGameoverMessage.textContent = `Kazanılan Ödül: ${formatPrizeString(earnedMoney)}`;
  
  mLeaderboardBody.innerHTML = '';
  if (topScores.length === 0) {
    const row = document.createElement('tr');
    row.innerHTML = `<td colspan="3" style="text-align: center; color: var(--text-secondary);">Henüz kaydedilmiş grup skoru yok.</td>`;
    mLeaderboardBody.appendChild(row);
  } else {
    topScores.forEach((rec, idx) => {
      const row = document.createElement('tr');
      if (rec.currentPlayer) {
        row.classList.add('highlight-row');
      }
      row.innerHTML = `
        <td>${idx + 1}</td>
        <td>${rec.name}</td>
        <td>${formatPrizeString(rec.score)} (${rec.status})</td>
      `;
      mLeaderboardBody.appendChild(row);
    });
  }
  
  mGameoverPanel.classList.add('active');
}

function formatPrizeString(val) {
  if (val === 1000000) return "1.000.000 ₺";
  if (val >= 1000) {
    return val.toLocaleString('tr-TR') + " ₺";
  }
  return val + " ₺";
}

// Leaderboard Screen Button bindings
mRestartBtn.addEventListener('click', () => {
  playClickSound();
  mGameoverPanel.classList.remove('active');
  switchScreen('main-menu-screen');
  
  const globalOverlay = document.getElementById('global-name-overlay');
  const globalInput = document.getElementById('global-player-name-input');
  if (globalOverlay && globalInput) {
    globalInput.value = '';
    globalOverlay.classList.add('active');
    globalInput.focus();
  }
});

if (mExitBtn) {
  mExitBtn.addEventListener('click', () => {
    playClickSound();
    mGameoverPanel.classList.remove('active');
    switchScreen('main-menu-screen');
  });
}

// --- SETTINGS PANEL CONTROLS ENGINE ---
const settingsToggle = document.getElementById('settings-toggle');
const settingsModal = document.getElementById('settings-modal');
const closeSettings = document.getElementById('close-settings');
const saveSettings = document.getElementById('save-settings');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Setting elements
const inputMasterVol = document.getElementById('setting-master-volume');
const valMasterVol = document.getElementById('val-master-volume');
const checkSFX = document.getElementById('setting-sfx-toggle');
const checkMusic = document.getElementById('setting-music-toggle');
const musicTypeGroup = document.getElementById('music-type-group');
const selectMusicType = document.getElementById('setting-music-type');
const inputMusicVol = document.getElementById('setting-music-volume');
const valMusicVol = document.getElementById('val-music-volume');
const inputPartCount = document.getElementById('setting-particle-count');
const valPartCount = document.getElementById('val-particle-count');
const inputPartSpeed = document.getElementById('setting-particle-speed');
const valPartSpeed = document.getElementById('val-particle-speed');
const checkPerf = document.getElementById('setting-perf-mode');
const checkScaling = document.getElementById('setting-scaling-toggle');
const inputUsername = document.getElementById('setting-username');
const selectTheme = document.getElementById('setting-theme');
const selectDifficulty = document.getElementById('setting-difficulty');

// Open/Close Modal
settingsToggle.addEventListener('click', () => {
  playClickSound();
  syncSettingsToUI();
  settingsModal.classList.add('active');
});

closeSettings.addEventListener('click', () => {
  playClickSound();
  settingsModal.classList.remove('active');
});

settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) {
    playClickSound();
    settingsModal.classList.remove('active');
  }
});

// Tab switching
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    playClickSound();
    tabButtons.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    
    btn.classList.add('active');
    const targetTab = btn.getAttribute('data-tab');
    document.getElementById(targetTab).classList.add('active');
  });
});

function syncSettingsToUI() {
  inputMasterVol.value = settings.masterVolume;
  valMasterVol.textContent = settings.masterVolume + '%';
  
  checkSFX.checked = settings.sfxEnabled;
  checkMusic.checked = settings.musicEnabled;
  
  // Show/Hide music style select
  musicTypeGroup.style.display = settings.musicEnabled ? 'flex' : 'none';
  selectMusicType.value = settings.musicType;

  inputMusicVol.value = settings.musicVolume;
  valMusicVol.textContent = settings.musicVolume + '%';
  
  inputPartCount.value = settings.particleCount;
  valPartCount.textContent = settings.particleCount;
  
  inputPartSpeed.value = settings.particleSpeed;
  valPartSpeed.textContent = getSpeedLabel(settings.particleSpeed);
  
  checkPerf.checked = settings.perfMode;
  if (checkScaling) checkScaling.checked = settings.smartBoardScaling;
  inputUsername.value = settings.username;
  selectTheme.value = settings.theme;
  selectDifficulty.value = settings.difficulty;
}

function getSpeedLabel(val) {
  const speedLabels = {
    1: 'Yavaş',
    2: 'Normal',
    3: 'Hızlı',
    4: 'Çok Hızlı',
    5: 'Işık Hızı'
  };
  return speedLabels[val] || 'Normal';
}

// Dynamic updates while adjusting controls (Live Preview)
inputMasterVol.addEventListener('input', () => {
  valMasterVol.textContent = inputMasterVol.value + '%';
  settings.masterVolume = parseInt(inputMasterVol.value);
  updateMusicVolumeNode();
});

inputMusicVol.addEventListener('input', () => {
  valMusicVol.textContent = inputMusicVol.value + '%';
  settings.musicVolume = parseInt(inputMusicVol.value);
  updateMusicVolumeNode();
});

inputPartCount.addEventListener('input', () => {
  valPartCount.textContent = inputPartCount.value;
  settings.particleCount = parseInt(inputPartCount.value);
  adjustParticleCount();
});

inputPartSpeed.addEventListener('input', () => {
  valPartSpeed.textContent = getSpeedLabel(inputPartSpeed.value);
  settings.particleSpeed = parseInt(inputPartSpeed.value);
  updateParticleSpeeds();
});

selectTheme.addEventListener('change', () => {
  applyTheme(selectTheme.value);
});

function applyTheme(themeName) {
  document.body.classList.remove('theme-cyan', 'theme-purple', 'theme-green');
  document.body.classList.add(`theme-${themeName}`);
  updateCachedThemeAccentRGB();
  particles.forEach(p => {
    p.color = Math.random() > 0.5 ? `rgba(${mCachedThemeAccentRGB}, 0.4)` : 'rgba(185, 0, 255, 0.4)';
  });
}

checkPerf.addEventListener('change', () => {
  settings.perfMode = checkPerf.checked;
  if (settings.perfMode) {
    document.body.classList.add('low-perf');
  } else {
    document.body.classList.remove('low-perf');
  }
});

if (checkScaling) {
  checkScaling.addEventListener('change', () => {
    settings.smartBoardScaling = checkScaling.checked;
    updateScaling();
  });
}


// Show/Hide music type selection on switch toggling
checkMusic.addEventListener('change', () => {
  settings.musicEnabled = checkMusic.checked;
  musicTypeGroup.style.display = settings.musicEnabled ? 'flex' : 'none';
  if (settings.musicEnabled) {
    startAmbientMusic();
  } else {
    stopAmbientMusic();
  }
});

// Dynamic music style changes on select change
selectMusicType.addEventListener('change', () => {
  settings.musicType = selectMusicType.value;
  restartAmbientMusic();
});

// Save Settings Form
saveSettings.addEventListener('click', () => {
  settings.masterVolume = parseInt(inputMasterVol.value);
  settings.sfxEnabled = checkSFX.checked;
  settings.musicEnabled = checkMusic.checked;
  settings.musicType = selectMusicType.value;
  settings.musicVolume = parseInt(inputMusicVol.value);
  settings.particleCount = parseInt(inputPartCount.value);
  settings.particleSpeed = parseInt(inputPartSpeed.value);
  settings.perfMode = checkPerf.checked;
  if (checkScaling) settings.smartBoardScaling = checkScaling.checked;
  settings.username = inputUsername.value.trim() || 'Fenciler';
  settings.theme = selectTheme.value;
  settings.difficulty = selectDifficulty.value;
  
  saveSettingsToStorage();
  
  applyTheme(settings.theme);
  adjustParticleCount();
  updateParticleSpeeds();
  updateScaling();
  
  if (settings.perfMode) {
    document.body.classList.add('low-perf');
  } else {
    document.body.classList.remove('low-perf');
  }
  
  if (settings.musicEnabled) {
    startAmbientMusic();
  } else {
    stopAmbientMusic();
  }
  
  welcomeText.textContent = `Aktif Grup: ${settings.username} | Zihnini zorla, elementleri birleştir!`;
  
  playClickSound();
  settingsModal.classList.remove('active');
});


// --- INITIALIZATION ---
loadSettings();
applyTheme(settings.theme);
updateScaling();

if (settings.perfMode) {
  document.body.classList.add('low-perf');
}

// Update welcome message based on saved name
if (welcomeText) {
  welcomeText.textContent = `Aktif Grup: ${settings.username} | Çarkı Çevir ve Oyuna Başla!`;
}

// Initialize Global Name Overlay prefill & handler
const globalSaveBtn = document.getElementById('global-save-name-btn');
const globalNameInput = document.getElementById('global-player-name-input');
const globalNameOverlay = document.getElementById('global-name-overlay');

if (globalSaveBtn && globalNameInput && globalNameOverlay) {
  globalNameInput.value = settings.username || "Fenciler";
  
  globalSaveBtn.addEventListener('click', () => {
    const enteredName = globalNameInput.value.trim();
    if (!enteredName) {
      alert("Lütfen bir grup ismi girin!");
      globalNameInput.focus();
      return;
    }
    
    settings.username = enteredName;
    saveSettingsToStorage();
    
    playClickSound();
    globalNameOverlay.classList.remove('active');
    
    if (welcomeText) {
      welcomeText.textContent = `Aktif Grup: ${settings.username} | Çarkı Çevir ve Oyuna Başla!`;
    }
  });
}

// Initialize Wheel button listeners
const wheelSpinBtn = document.getElementById('wheel-spin-btn');
const wheelCenterClick = document.getElementById('wheel-center-click');
const wheelPlayBtn = document.getElementById('wheel-play-btn');

if (wheelSpinBtn) {
  wheelSpinBtn.addEventListener('click', () => {
    playClickSound();
    spinWheel();
  });
}

if (wheelCenterClick) {
  wheelCenterClick.addEventListener('click', () => {
    playClickSound();
    spinWheel();
  });
}

if (wheelPlayBtn) {
  wheelPlayBtn.addEventListener('click', () => {
    if (selectedGame) {
      playClickSound();
      switchScreen(`${selectedGame}-screen`);
    }
  });
}

// Initial setup to lock game cards until wheel is spun
resetWheelState();

resizeCanvas();
adjustParticleCount();
animate();

// Try starting music if active
document.body.addEventListener('click', () => {
  if (settings.musicEnabled) {
    startAmbientMusic();
  }
}, { once: true });


// --- COLLAPSIBLE SIDEBAR DRAWER BINDINGS ---
const millionaireSidebar = document.getElementById('millionaire-sidebar');
const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
const mJokerButtons = document.querySelectorAll('.m-joker');

if (sidebarToggleBtn && millionaireSidebar) {
  sidebarToggleBtn.addEventListener('click', () => {
    playClickSound();
    millionaireSidebar.classList.toggle('open');
  });
}

mAnswerBtns.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    playHoverSound();
  });
});

mJokerButtons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    playHoverSound();
  });
});

document.getElementById('joker-fifty').addEventListener('click', () => {
  if (!mGameActive || mLockInput) return;
  if (mUsedJokers.fifty) return;
  
  playClickSound();
  mUsedJokers.fifty = true;
  document.getElementById('joker-fifty').classList.add('used');
  
  // Pick two random wrong answers
  const correctIdx = mCurrentQuestion.answer;
  const wrongIndices = [];
  for (let i = 0; i < 4; i++) {
    if (i !== correctIdx) {
      wrongIndices.push(i);
    }
  }
  
  // Randomly select 2 to remove by shuffling
  for (let i = wrongIndices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
  }
  
  // Hide and disable the first two
  const toRemove = wrongIndices.slice(0, 2);
  toRemove.forEach(idx => {
    mAnswerBtns[idx].style.opacity = '0';
    mAnswerBtns[idx].style.pointerEvents = 'none';
  });
});

document.getElementById('joker-double').addEventListener('click', () => {
  if (!mGameActive || mLockInput) return;
  if (mCurrentLevel < 10) return;
  if (mUsedJokers.double) return;
  
  playClickSound();
  mUsedJokers.double = true;
  document.getElementById('joker-double').classList.add('used');
  mDoubleAnswerActive = true;
  
  const doubleBanner = document.getElementById('m-double-active-banner');
  if (doubleBanner) doubleBanner.classList.remove('hidden');
});

document.getElementById('joker-phone').addEventListener('click', () => {
  if (!mGameActive || mLockInput) return;
  if (mUsedJokers.phone) return;
  
  playClickSound();
  mUsedJokers.phone = true;
  document.getElementById('joker-phone').classList.add('used');
  
  // Pause main timer
  clearInterval(mTimerInterval);
  
  const phoneWrapper = document.getElementById('m-phone-timer-wrapper');
  const phoneCounter = document.getElementById('m-phone-timer-counter');
  if (phoneWrapper) {
    phoneWrapper.classList.remove('hidden');
  }
  
  mPhoneTimerCount = 30;
  if (phoneCounter) phoneCounter.textContent = mPhoneTimerCount;
  updatePhoneTimerSVG(mPhoneTimerCount);
  
  clearInterval(mPhoneTimerInterval);
  mPhoneTimerInterval = setInterval(() => {
    if (!mGameActive) {
      clearInterval(mPhoneTimerInterval);
      return;
    }
    mPhoneTimerCount--;
    if (phoneCounter) phoneCounter.textContent = mPhoneTimerCount;
    updatePhoneTimerSVG(mPhoneTimerCount);
    
    if (mPhoneTimerCount <= 0) {
      clearInterval(mPhoneTimerInterval);
      mPhoneTimerInterval = null;
      if (phoneWrapper) phoneWrapper.classList.add('hidden');
      alert("⏱️ Sınıfta birine sorma / telefon görüşmesi süresi bitti!");
      
      // Resume main timer if level <= 10
      if (mCurrentLevel <= 10) {
        startQuestionTimer();
      }
    }
  }, 1000);
});

function updatePhoneTimerSVG(count) {
  const circle = document.getElementById('phone-timer-circle');
  if (circle) {
    const perimeter = 2 * Math.PI * 22; // 138.2
    const offset = perimeter - (count / 30) * perimeter;
    circle.style.strokeDashoffset = offset;
  }
}

// Audience Joker oylama modal opening
document.getElementById('joker-audience').addEventListener('click', () => {
  if (!mGameActive || mLockInput) return;
  if (mUsedJokers.audience) return;
  
  playClickSound();
  
  // Reset oylama inputs
  document.getElementById('vote-val-A').textContent = "0";
  document.getElementById('vote-val-B').textContent = "0";
  document.getElementById('vote-val-C').textContent = "0";
  document.getElementById('vote-val-D').textContent = "0";
  
  // Select option A by default
  mActiveVoteOption = "A";
  document.querySelectorAll('.vote-option-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-option') === "A") {
      btn.classList.add('active');
    }
  });
  
  // Open modal overlay
  document.getElementById('m-audience-modal').classList.add('active');
});

// Close Audience Modal
const closeAudienceBtn = document.getElementById('close-audience-modal');
if (closeAudienceBtn) {
  closeAudienceBtn.addEventListener('click', () => {
    playClickSound();
    document.getElementById('m-audience-modal').classList.remove('active');
  });
}

// Option selector buttons in Modal
document.querySelectorAll('.vote-option-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    playClickSound();
    document.querySelectorAll('.vote-option-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    mActiveVoteOption = btn.getAttribute('data-option');
  });
});

// Numpad digits click handlers
document.querySelectorAll('.num-btn[data-val]').forEach(btn => {
  btn.addEventListener('click', () => {
    playClickSound();
    const valSpan = document.getElementById('vote-val-' + mActiveVoteOption);
    if (valSpan) {
      const current = valSpan.textContent;
      const digit = btn.getAttribute('data-val');
      if (current === "0") {
        valSpan.textContent = digit;
      } else {
        if (current.length < 3) { // cap at 3 digits
          valSpan.textContent = current + digit;
        }
      }
    }
  });
});

// Numpad clear click handler
const numpadClearBtn = document.getElementById('numpad-clear');
if (numpadClearBtn) {
  numpadClearBtn.addEventListener('click', () => {
    playClickSound();
    const valSpan = document.getElementById('vote-val-' + mActiveVoteOption);
    if (valSpan) {
      valSpan.textContent = "0";
    }
  });
}

// Numpad backspace click handler
const numpadBackBtn = document.getElementById('numpad-back');
if (numpadBackBtn) {
  numpadBackBtn.addEventListener('click', () => {
    playClickSound();
    const valSpan = document.getElementById('vote-val-' + mActiveVoteOption);
    if (valSpan) {
      const current = valSpan.textContent;
      if (current.length <= 1) {
        valSpan.textContent = "0";
      } else {
        valSpan.textContent = current.slice(0, -1);
      }
    }
  });
}

// Save Audience Votes click handler
const saveAudienceVotesBtn = document.getElementById('save-audience-votes');
if (saveAudienceVotesBtn) {
  saveAudienceVotesBtn.addEventListener('click', () => {
    playClickSound();
    
    const A = parseInt(document.getElementById('vote-val-A').textContent) || 0;
    const B = parseInt(document.getElementById('vote-val-B').textContent) || 0;
    const C = parseInt(document.getElementById('vote-val-C').textContent) || 0;
    const D = parseInt(document.getElementById('vote-val-D').textContent) || 0;
    
    const total = A + B + C + D;
    if (total === 0) {
      alert("Lütfen en az bir şık için sınıf oyu girin!");
      return;
    }
    
    const pctA = Math.round((A / total) * 100);
    const pctB = Math.round((B / total) * 100);
    const pctC = Math.round((C / total) * 100);
    const pctD = Math.round((D / total) * 100);
    
    // Display results above the question box
    document.getElementById('m-audience-results-vals').textContent = `A: %${pctA} | B: %${pctB} | C: %${pctC} | D: %${pctD}`;
    document.getElementById('m-audience-results').classList.remove('hidden');
    
    // Mark joker as used and close modal
    mUsedJokers.audience = true;
    document.getElementById('joker-audience').classList.add('used');
    document.getElementById('m-audience-modal').classList.remove('active');
  });
}

// ==========================================
// --- GAME 2: TÜRLÜ TÜRLÜ ENERJİLER GAME ENGINE ---
// ==========================================
let eScore = 0;
let eTimerCount = 60;
let eTimerInterval = null;
let eCurrentEvent = null;
let eGameActive = false;
let eLockInput = false;
let eGroupName = "Fenciler";

const eScoreDisplay = document.getElementById('e-score-display');
const eTimerDisplay = document.getElementById('e-timer-display');
const eGroupDisplay = document.getElementById('e-group-display');
const eEventText = document.getElementById('e-event-text');
const eEventCard = document.getElementById('e-event-card');
const eCategoryBtns = document.querySelectorAll('.e-category-btn');

const eIntroPanel = document.getElementById('e-intro-panel');
const ePlayerNameInput = document.getElementById('e-player-name-input');
const eStartBtn = document.getElementById('e-start-btn');

const eGameoverPanel = document.getElementById('e-gameover-panel');
const eGameoverMessage = document.getElementById('e-gameover-message');
const eLeaderboardBody = document.getElementById('e-leaderboard-body');
const eRestartBtn = document.getElementById('e-restart-btn');
const eExitBtn = document.getElementById('e-exit-btn');
const eClearLeaderboardBtn = document.getElementById('e-clear-leaderboard-btn');

function showEnergiesIntroPanel() {
  eGameActive = false;
  eLockInput = true;
  clearInterval(eTimerInterval);
  
  if (eIntroPanel) eIntroPanel.classList.add('active');
  if (eGameoverPanel) eGameoverPanel.classList.remove('active');
  
  // Seed group name input
  if (ePlayerNameInput) ePlayerNameInput.value = settings.username || "Fenciler";
}

if (eStartBtn) {
  eStartBtn.addEventListener('click', () => {
    const enteredName = ePlayerNameInput.value.trim();
    if (enteredName) {
      settings.username = enteredName;
      saveSettingsToStorage();
    }
    playClickSound();
    if (eIntroPanel) eIntroPanel.classList.remove('active');
    startEnergiesGameInternal();
  });
}

function startEnergiesGameInternal() {
  eScore = 0;
  eTimerCount = 60;
  eGameActive = true;
  eLockInput = false;
  eGroupName = settings.username || "Fenciler";
  
  if (eScoreDisplay) eScoreDisplay.textContent = eScore;
  if (eTimerDisplay) eTimerDisplay.textContent = eTimerCount;
  if (eGroupDisplay) eGroupDisplay.textContent = eGroupName;
  
  loadEnergiesEvent();
  startEnergiesTimer();
}

function loadEnergiesEvent() {
  if (!eGameActive) return;
  eLockInput = false;
  
  if (typeof ENERGY_DATABASE === 'undefined' || ENERGY_DATABASE.length === 0) {
    console.error("ENERGY_DATABASE not found.");
    return;
  }
  
  // Clean old flash classes
  if (eEventCard) {
    eEventCard.classList.remove('correct-flash', 'incorrect-flash');
  }
  
  // Pick a random event
  const randomIndex = Math.floor(Math.random() * ENERGY_DATABASE.length);
  eCurrentEvent = ENERGY_DATABASE[randomIndex];
  
  if (eEventText) {
    eEventText.textContent = eCurrentEvent.text;
  }
}

function startEnergiesTimer() {
  clearInterval(eTimerInterval);
  eTimerInterval = setInterval(() => {
    if (!eGameActive || eLockInput) return;
    
    eTimerCount--;
    if (eTimerDisplay) eTimerDisplay.textContent = eTimerCount;
    
    if (eTimerCount <= 0) {
      clearInterval(eTimerInterval);
      endEnergiesGame(true);
    }
  }, 1000);
}

function endEnergiesGame(showOverlay) {
  eGameActive = false;
  eLockInput = true;
  clearInterval(eTimerInterval);
  
  if (showOverlay) {
    saveEnergiesScoreAndShowLeaderboard();
  }
}

// Handle classification clicks
eCategoryBtns.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    playHoverSound();
  });
  
  btn.addEventListener('click', () => {
    if (!eGameActive || eLockInput) return;
    eLockInput = true;
    
    const chosenType = btn.getAttribute('data-type');
    if (chosenType === eCurrentEvent.type) {
      // CORRECT: +10 pts
      eScore += 10;
      playCorrectAnswerSound();
      if (eEventCard) eEventCard.classList.add('correct-flash');
    } else {
      // INCORRECT: -5 pts
      eScore = Math.max(0, eScore - 5);
      playWrongAnswerSound();
      if (eEventCard) eEventCard.classList.add('incorrect-flash');
    }
    
    if (eScoreDisplay) eScoreDisplay.textContent = eScore;
    
    // Wait 800ms and load next event
    setTimeout(() => {
      loadEnergiesEvent();
    }, 800);
  });
});

// Leaderboard database helper
function getEnergiesLeaderboard() {
  const saved = localStorage.getItem('fen_energies_leaderboard');
  if (saved) {
    try { return JSON.parse(saved); } catch(e) {}
  }
  return [];
}

function saveEnergiesScoreAndShowLeaderboard() {
  const formattedDate = new Date().toLocaleDateString('tr-TR');
  const scores = getEnergiesLeaderboard();
  
  const record = {
    name: eGroupName,
    score: eScore,
    date: formattedDate,
    currentPlayer: true
  };
  
  scores.push(record);
  scores.sort((a, b) => b.score - a.score);
  
  const topScores = scores.slice(0, 8);
  localStorage.setItem('fen_energies_leaderboard', JSON.stringify(topScores));
  
  if (eGameoverMessage) {
    eGameoverMessage.textContent = `Kazanılan Toplam Skor: ${eScore} Puan`;
  }
  
  if (eLeaderboardBody) {
    eLeaderboardBody.innerHTML = '';
    if (topScores.length === 0) {
      eLeaderboardBody.innerHTML = `<tr><td colspan="3" style="text-align: center; color: var(--text-secondary);">Henüz kaydedilmiş grup skoru yok.</td></tr>`;
    } else {
      topScores.forEach((rec, idx) => {
        const row = document.createElement('tr');
        if (rec.currentPlayer) {
          row.classList.add('highlight-row');
        }
        row.innerHTML = `
          <td>${idx + 1}</td>
          <td>${rec.name}</td>
          <td>${rec.score} Puan</td>
        `;
        eLeaderboardBody.appendChild(row);
      });
    }
  }
  
  if (eGameoverPanel) {
    eGameoverPanel.classList.add('active');
  }
}

// Game Over screen button listeners
if (eRestartBtn) {
  eRestartBtn.addEventListener('click', () => {
    playClickSound();
    if (eGameoverPanel) eGameoverPanel.classList.remove('active');
    switchScreen('main-menu-screen');
    
    const globalOverlay = document.getElementById('global-name-overlay');
    const globalInput = document.getElementById('global-player-name-input');
    if (globalOverlay && globalInput) {
      globalInput.value = '';
      globalOverlay.classList.add('active');
      globalInput.focus();
    }
  });
}

if (eExitBtn) {
  eExitBtn.addEventListener('click', () => {
    playClickSound();
    if (eGameoverPanel) eGameoverPanel.classList.remove('active');
    switchScreen('main-menu-screen');
  });
}

if (eClearLeaderboardBtn) {
  eClearLeaderboardBtn.addEventListener('click', () => {
    if (confirm("Türlü Türlü Enerjiler liderlik tablosunu temizlemek istediğinize emin misiniz?")) {
      playClickSound();
      localStorage.removeItem('fen_energies_leaderboard');
      if (eLeaderboardBody) {
        eLeaderboardBody.innerHTML = `<tr><td colspan="3" style="text-align: center; color: var(--text-secondary);">Henüz kaydedilmiş grup skoru yok.</td></tr>`;
      }
      if (eGameoverMessage) {
        eGameoverMessage.textContent = "Skorlar Temizlendi";
      }
    }
  });
}

// ==========================================
// --- GAME 3: ELEMENTLERİ BİRLEŞTİR GAME ENGINE ---
// ==========================================
let elScore = 0;
let elTimerCount = 60;
let elTimerInterval = null;
let elBeakerAtoms = []; // Holds symbols (e.g. ['H', 'O', 'H'])
let elCurrentTarget = null;
let elGameActive = false;
let elLockInput = false;
let elGroupName = "Fenciler";
let elHintUsed = false;
const ELEMENT_DEFS = [
  // P1
  [1, "H", "Hidrojen", 1, 1, "nonmetal"],
  [2, "He", "Helyum", 18, 1, "noble"],
  // P2
  [3, "Li", "Lityum", 1, 2, "alkali"],
  [4, "Be", "Berilyum", 2, 2, "alkaline"],
  [5, "B", "Bor", 13, 2, "metalloid"],
  [6, "C", "Karbon", 14, 2, "nonmetal"],
  [7, "N", "Azot", 15, 2, "nonmetal"],
  [8, "O", "Oksijen", 16, 2, "nonmetal"],
  [9, "F", "Flor", 17, 2, "halogen"],
  [10, "Ne", "Neon", 18, 2, "noble"],
  // P3
  [11, "Na", "Sodyum", 1, 3, "alkali"],
  [12, "Mg", "Magnezyum", 2, 3, "alkaline"],
  [13, "Al", "Alüminyum", 13, 3, "metal"],
  [14, "Si", "Silisyum", 14, 3, "metalloid"],
  [15, "P", "Fosfor", 15, 3, "nonmetal"],
  [16, "S", "Kükürt", 16, 3, "nonmetal"],
  [17, "Cl", "Klor", 17, 3, "halogen"],
  [18, "Ar", "Argon", 18, 3, "noble"],
  // P4
  [19, "K", "Potasyum", 1, 4, "alkali"],
  [20, "Ca", "Kalsiyum", 2, 4, "alkaline"],
  [21, "Sc", "Skandiyum", 3, 4, "transition"],
  [22, "Ti", "Titanyum", 4, 4, "transition"],
  [23, "V", "Vanadyum", 5, 4, "transition"],
  [24, "Cr", "Krom", 6, 4, "transition"],
  [25, "Mn", "Manganez", 7, 4, "transition"],
  [26, "Fe", "Demir", 8, 4, "transition"],
  [27, "Co", "Kobalt", 9, 4, "transition"],
  [28, "Ni", "Nikel", 10, 4, "transition"],
  [29, "Cu", "Bakır", 11, 4, "transition"],
  [30, "Zn", "Çinko", 12, 4, "transition"],
  [31, "Ga", "Galyum", 13, 4, "metal"],
  [32, "Ge", "Germanyum", 14, 4, "metalloid"],
  [33, "As", "Arsenik", 15, 4, "metalloid"],
  [34, "Se", "Selenyum", 16, 4, "nonmetal"],
  [35, "Br", "Brom", 17, 4, "halogen"],
  [36, "Kr", "Kripton", 18, 4, "noble"],
  // P5
  [37, "Rb", "Rubidyum", 1, 5, "alkali"],
  [38, "Sr", "Stronsiyum", 2, 5, "alkaline"],
  [39, "Y", "İtriyum", 3, 5, "transition"],
  [40, "Zr", "Zirkonyum", 4, 5, "transition"],
  [41, "Nb", "Niyobyum", 5, 5, "transition"],
  [42, "Mo", "Molibden", 6, 5, "transition"],
  [43, "Tc", "Teknesyum", 7, 5, "transition"],
  [44, "Ru", "Rutenyum", 8, 5, "transition"],
  [45, "Rh", "Rodyum", 9, 5, "transition"],
  [46, "Pd", "Paladyum", 10, 5, "transition"],
  [47, "Ag", "Gümüş", 11, 5, "transition"],
  [48, "Cd", "Kadmiyum", 12, 5, "transition"],
  [49, "In", "İndiyum", 13, 5, "metal"],
  [50, "Sn", "Kalay", 14, 5, "metal"],
  [51, "Sb", "Antimon", 15, 5, "metalloid"],
  [52, "Te", "Tellür", 16, 5, "metalloid"],
  [53, "I", "İyot", 17, 5, "halogen"],
  [54, "Xe", "Ksenon", 18, 5, "noble"],
  // P6
  [55, "Cs", "Sezyum", 1, 6, "alkali"],
  [56, "Ba", "Baryum", 2, 6, "alkaline"],
  [57, "La", "Lantan", 4, 8, "lanthanide"],
  [58, "Ce", "Seryum", 5, 8, "lanthanide"],
  [59, "Pr", "Praseodim", 6, 8, "lanthanide"],
  [60, "Nd", "Neodim", 7, 8, "lanthanide"],
  [61, "Pm", "Prometyum", 8, 8, "lanthanide"],
  [62, "Sm", "Samaryum", 9, 8, "lanthanide"],
  [63, "Eu", "Europyum", 10, 8, "lanthanide"],
  [64, "Gd", "Gadolinyum", 11, 8, "lanthanide"],
  [65, "Tb", "Terbiyum", 12, 8, "lanthanide"],
  [66, "Dy", "Disprozyum", 13, 8, "lanthanide"],
  [67, "Ho", "Holmiyum", 14, 8, "lanthanide"],
  [68, "Er", "Erbiyum", 15, 8, "lanthanide"],
  [69, "Tm", "Tulyum", 16, 8, "lanthanide"],
  [70, "Yb", "İterbiyum", 17, 8, "lanthanide"],
  [71, "Lu", "Lutesyum", 18, 8, "lanthanide"],
  [72, "Hf", "Hafniyum", 4, 6, "transition"],
  [73, "Ta", "Tantal", 5, 6, "transition"],
  [74, "W", "Volfram", 6, 6, "transition"],
  [75, "Re", "Renyum", 7, 6, "transition"],
  [76, "Os", "Osmiyum", 8, 6, "transition"],
  [77, "Ir", "İridyum", 9, 6, "transition"],
  [78, "Pt", "Platin", 10, 6, "transition"],
  [79, "Au", "Altın", 11, 6, "transition"],
  [80, "Hg", "Cıva", 12, 6, "transition"],
  [81, "Tl", "Talyum", 13, 6, "metal"],
  [82, "Pb", "Kurşun", 14, 6, "metal"],
  [83, "Bi", "Bismut", 15, 6, "metal"],
  [84, "Po", "Polonyum", 16, 6, "metalloid"],
  [85, "At", "Astatin", 17, 6, "halogen"],
  [86, "Rn", "Radon", 18, 6, "noble"],
  // P7
  [87, "Fr", "Fransiyum", 1, 7, "alkali"],
  [88, "Ra", "Radyum", 2, 7, "alkaline"],
  [89, "Ac", "Aktinyum", 4, 9, "actinide"],
  [90, "Th", "Toryum", 5, 9, "actinide"],
  [91, "Pa", "Protaktinyum", 6, 9, "actinide"],
  [92, "U", "Uranyum", 7, 9, "actinide"],
  [93, "Np", "Neptünyum", 8, 9, "actinide"],
  [94, "Pu", "Plutonyum", 9, 9, "actinide"],
  [95, "Am", "Amerikyum", 10, 9, "actinide"],
  [96, "Cm", "Kuryum", 11, 9, "actinide"],
  [97, "Bk", "Berkelyum", 12, 9, "actinide"],
  [98, "Cf", "Kaliforniyum", 13, 9, "actinide"],
  [99, "Es", "Aynştaynyum", 14, 9, "actinide"],
  [100, "Fm", "Fermiyum", 15, 9, "actinide"],
  [101, "Md", "Mendelevyum", 16, 9, "actinide"],
  [102, "No", "Nobelyum", 17, 9, "actinide"],
  [103, "Lr", "Lavrensiyum", 18, 9, "actinide"],
  [104, "Rf", "Rutherfordiyum", 4, 7, "transition"],
  [105, "Db", "Dubniyum", 5, 7, "transition"],
  [106, "Sg", "Seaborgiyum", 6, 7, "transition"],
  [107, "Bh", "Bohriyum", 7, 7, "transition"],
  [108, "Hs", "Hasiyum", 8, 7, "transition"],
  [109, "Mt", "Meitneriyum", 9, 7, "transition"],
  [110, "Ds", "Darmstadtiyum", 10, 7, "transition"],
  [111, "Rg", "Röntgenyum", 11, 7, "transition"],
  [112, "Cn", "Kopernikyum", 12, 7, "transition"],
  [113, "Nh", "Nihonyum", 13, 7, "metal"],
  [114, "Fl", "Flerovyum", 14, 7, "metal"],
  [115, "Mc", "Moskovyum", 15, 7, "metal"],
  [116, "Lv", "Livermoryum", 16, 7, "metal"],
  [117, "Ts", "Tennessin", 17, 7, "halogen"],
  [118, "Og", "Oganesson", 18, 7, "noble"]
];

const TYPE_STYLES = {
  nonmetal: { color: "var(--neon-cyan)", rgb: "0, 242, 254" },
  noble: { color: "#f43f5e", rgb: "244, 63, 94" },
  alkali: { color: "#a855f7", rgb: "168, 85, 247" },
  alkaline: { color: "#6366f1", rgb: "99, 102, 241" },
  metalloid: { color: "#eab308", rgb: "234, 179, 8" },
  halogen: { color: "#3b82f6", rgb: "59, 130, 246" },
  metal: { color: "#10b981", rgb: "16, 185, 129" },
  transition: { color: "#ec4899", rgb: "236, 72, 153" },
  lanthanide: { color: "#fb923c", rgb: "251, 146, 60" },
  actinide: { color: "#f97316", rgb: "249, 115, 22" }
};

const ALL_ELEMENTS = ELEMENT_DEFS.map(def => {
  const style = TYPE_STYLES[def[5]] || { color: "#ffffff", rgb: "255, 255, 255" };
  return {
    num: def[0],
    sym: def[1],
    name: def[2],
    group: def[3],
    period: def[4],
    type: def[5],
    color: style.color,
    rgb: style.rgb
  };
});

const COMPOUNDS_DATABASE = [
  { name: "Su", formula: "H₂O", targetCounts: { H: 2, O: 1 } },
  { name: "Karbondioksit", formula: "CO₂", targetCounts: { C: 1, O: 2 } },
  { name: "Amonyak", formula: "NH₃", targetCounts: { N: 1, H: 3 } },
  { name: "Yemek Tuzu (Sodyum Klorür)", formula: "NaCl", targetCounts: { Na: 1, Cl: 1 } },
  { name: "Tuz Ruhu (Hidroklorik Asit)", formula: "HCl", targetCounts: { H: 1, Cl: 1 } },
  { name: "Metan Gazı", formula: "CH₄", targetCounts: { C: 1, H: 4 } },
  { name: "Kükürtdioksit", formula: "SO₂", targetCounts: { S: 1, O: 2 } },
  { name: "Karbonmonoksit", formula: "CO", targetCounts: { C: 1, O: 1 } },
  { name: "Kezzap (Nitrik Asit)", formula: "HNO₃", targetCounts: { H: 1, N: 1, O: 3 } },
  { name: "Zaç Yağı (Sülfürik Asit)", formula: "H₂SO₄", targetCounts: { H: 2, S: 1, O: 4 } },
  { name: "Glikoz (Basit Şeker)", formula: "C₆H₁₂O₆", targetCounts: { C: 6, H: 12, O: 6 } }
];

const SUBSCRIPTS = {
  '0': '₀', '1': '', '2': '₂', '3': '₃', '4': '₄', '5': '₅',
  '6': '₆', '7': '₇', '8': '₈', '9': '₉', '10': '₁₀', '11': '₁₁', '12': '₁₂'
};

const elTargetName = document.getElementById('el-target-name');
const elHintToggle = document.getElementById('el-hint-toggle');
const elHintContent = document.getElementById('el-hint-content');
const elTargetHintFormula = document.getElementById('el-target-hint-formula');
const elBeakerContainer = document.getElementById('el-beaker-container');
const elAtomsLayer = document.getElementById('el-atoms-layer');
const elFormulaVal = document.getElementById('el-formula-val');
const elCombineBtn = document.getElementById('el-combine-btn');
const elClearBtn = document.getElementById('el-clear-btn');
const elDispenserBtns = document.querySelectorAll('.el-dispenser-btn');

const elScoreDisplay = document.getElementById('el-score-display');
const elTimerDisplay = document.getElementById('el-timer-display');
const elGroupDisplay = document.getElementById('el-group-display');

const elIntroPanel = document.getElementById('el-intro-panel');
const elPlayerNameInput = document.getElementById('el-player-name-input');
const elStartBtn = document.getElementById('el-start-btn');

const elGameoverPanel = document.getElementById('el-gameover-panel');
const elGameoverMessage = document.getElementById('el-gameover-message');
const elLeaderboardBody = document.getElementById('el-leaderboard-body');
const elRestartBtn = document.getElementById('el-restart-btn');
const elExitBtn = document.getElementById('el-exit-btn');
const elClearLeaderboardBtn = document.getElementById('el-clear-leaderboard-btn');

function showElementsIntroPanel() {
  elGameActive = false;
  elLockInput = true;
  clearInterval(elTimerInterval);
  
  if (elIntroPanel) elIntroPanel.classList.add('active');
  if (elGameoverPanel) elGameoverPanel.classList.remove('active');
  
  if (elPlayerNameInput) elPlayerNameInput.value = settings.username || "Fenciler";
}

if (elStartBtn) {
  elStartBtn.addEventListener('click', () => {
    const enteredName = elPlayerNameInput.value.trim();
    if (enteredName) {
      settings.username = enteredName;
      saveSettingsToStorage();
    }
    playClickSound();
    if (elIntroPanel) elIntroPanel.classList.remove('active');
    startElementsGameInternal();
  });
}

function startElementsGameInternal() {
  elScore = 0;
  elTimerCount = 60;
  elGameActive = true;
  elLockInput = false;
  elGroupName = settings.username || "Fenciler";
  
  if (elScoreDisplay) elScoreDisplay.textContent = elScore;
  if (elTimerDisplay) elTimerDisplay.textContent = elTimerCount;
  if (elGroupDisplay) elGroupDisplay.textContent = elGroupName;
  
  clearBeaker();
  loadElementsTarget();
  startElementsTimer();
}

function startElementsTimer() {
  clearInterval(elTimerInterval);
  elTimerInterval = setInterval(() => {
    if (!elGameActive || elLockInput) return;
    
    elTimerCount--;
    if (elTimerDisplay) elTimerDisplay.textContent = elTimerCount;
    
    if (elTimerCount <= 0) {
      clearInterval(elTimerInterval);
      endElementsGame(true);
    }
  }, 1000);
}

function endElementsGame(showOverlay) {
  elGameActive = false;
  elLockInput = true;
  clearInterval(elTimerInterval);
  
  if (showOverlay) {
    saveElementsScoreAndShowLeaderboard();
  }
}

function loadElementsTarget() {
  if (!elGameActive) return;
  elLockInput = false;
  elHintUsed = false; // Reset hint usage
  
  if (elHintContent) elHintContent.classList.add('hidden');
  
  // Pick random compound
  let chosen = null;
  do {
    chosen = COMPOUNDS_DATABASE[Math.floor(Math.random() * COMPOUNDS_DATABASE.length)];
  } while (elCurrentTarget && chosen.name === elCurrentTarget.name && COMPOUNDS_DATABASE.length > 1);
  
  elCurrentTarget = chosen;
  
  if (elTargetName) elTargetName.textContent = elCurrentTarget.name;
  if (elTargetHintFormula) elTargetHintFormula.textContent = elCurrentTarget.formula;
}

// Add atom to beaker
function addAtomToBeaker(symbol) {
  if (!elGameActive || elLockInput) return;
  
  // Limit max atoms to 25
  if (elBeakerAtoms.length >= 25) {
    return;
  }
  
  elBeakerAtoms.push(symbol);
  
  // Create sphere element
  const atomDiv = document.createElement('div');
  atomDiv.className = 'el-atom';
  atomDiv.textContent = symbol;
  
  const elData = ALL_ELEMENTS.find(e => e.sym === symbol) || { color: '#ffffff', rgb: '255, 255, 255' };
  atomDiv.style.setProperty('--el-atom-bg', elData.color);
  atomDiv.style.setProperty('--el-atom-glow', `rgba(${elData.rgb}, 0.5)`);
  
  // Assign random float pattern
  const rFloat = Math.floor(Math.random() * 4) + 1;
  atomDiv.classList.add(`el-float-${rFloat}`);
  
  // Position inside the beaker's liquid zone
  // Beaker dimensions: width: 200px, height: 280px. Liquid level at bottom 35% (98px)
  // We want atoms to render in bottom half
  const leftPos = Math.floor(Math.random() * 130) + 15; // 15 to 145px
  const topPos = Math.floor(Math.random() * 80) + 150;  // 150 to 230px
  
  atomDiv.style.left = `${leftPos}px`;
  atomDiv.style.top = `${topPos}px`;
  
  if (elAtomsLayer) {
    elAtomsLayer.appendChild(atomDiv);
  }
  
  updateBuiltFormula();
}

function clearBeaker() {
  elBeakerAtoms = [];
  if (elAtomsLayer) {
    elAtomsLayer.innerHTML = '';
  }
  updateBuiltFormula();
}

function updateBuiltFormula() {
  if (elBeakerAtoms.length === 0) {
    if (elFormulaVal) elFormulaVal.textContent = "BOŞ";
    return;
  }
  
  const counts = {};
  elBeakerAtoms.forEach(sym => {
    counts[sym] = (counts[sym] || 0) + 1;
  });
  
  // Check if it matches any textbook compound for ideal display
  let matched = null;
  COMPOUNDS_DATABASE.forEach(c => {
    let exact = true;
    // Check if counts match c.targetCounts
    const allKeys = new Set([...Object.keys(counts), ...Object.keys(c.targetCounts)]);
    allKeys.forEach(k => {
      if ((counts[k] || 0) !== (c.targetCounts[k] || 0)) {
        exact = false;
      }
    });
    if (exact) {
      matched = c;
    }
  });
  
  if (matched) {
    if (elFormulaVal) elFormulaVal.textContent = matched.formula;
    return;
  }
  
  // Format formula alphabetically or custom order ['Na', 'C', 'N', 'H', 'S', 'O', 'Cl']
  const order = ['Na', 'C', 'N', 'H', 'S', 'O', 'Cl'];
  const present = Object.keys(counts).sort((a, b) => {
    const idxA = order.indexOf(a);
    const idxB = order.indexOf(b);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.localeCompare(b);
  });
  
  let formulaStr = "";
  present.forEach(sym => {
    const c = counts[sym];
    formulaStr += sym + formatSubscript(c);
  });
  
  if (elFormulaVal) elFormulaVal.textContent = formulaStr;
}

function formatSubscript(num) {
  if (num === 1) return "";
  return num.toString().split('').map(digit => SUBSCRIPTS[digit] || digit).join('');
}

function checkReaction() {
  if (!elGameActive || elLockInput) return;
  elLockInput = true;
  
  const counts = {};
  elBeakerAtoms.forEach(sym => {
    counts[sym] = (counts[sym] || 0) + 1;
  });
  
  const targetCounts = elCurrentTarget.targetCounts;
  let matches = true;
  
  const allKeys = new Set([...Object.keys(counts), ...Object.keys(targetCounts)]);
  allKeys.forEach(k => {
    if ((counts[k] || 0) !== (targetCounts[k] || 0)) {
      matches = false;
    }
  });
  
  if (matches) {
    // CORRECT
    const pointsToAdd = elHintUsed ? 7 : 15;
    elScore += pointsToAdd;
    playCorrectAnswerSound();
    
    // Add success glow class
    if (elBeakerContainer) {
      elBeakerContainer.style.borderColor = 'var(--neon-green)';
      elBeakerContainer.style.boxShadow = '0 0 30px rgba(0, 255, 136, 0.4)';
    }
    
    if (elScoreDisplay) elScoreDisplay.textContent = elScore;
    
    setTimeout(() => {
      // Restore beaker styles
      if (elBeakerContainer) {
        elBeakerContainer.style.borderColor = '';
        elBeakerContainer.style.boxShadow = '';
      }
      clearBeaker();
      loadElementsTarget();
    }, 800);
    
  } else {
    // INCORRECT
    elScore = Math.max(0, elScore - 5);
    playWrongAnswerSound();
    
    // Shake beaker
    if (elBeakerContainer) {
      elBeakerContainer.classList.add('shake');
      elBeakerContainer.style.borderColor = '#ff3232';
      elBeakerContainer.style.boxShadow = '0 0 30px rgba(255, 50, 50, 0.4)';
    }
    
    if (elScoreDisplay) elScoreDisplay.textContent = elScore;
    
    setTimeout(() => {
      if (elBeakerContainer) {
        elBeakerContainer.classList.remove('shake');
        elBeakerContainer.style.borderColor = '';
        elBeakerContainer.style.boxShadow = '';
      }
      elLockInput = false;
    }, 800);
  }
}

// Bind hint toggle button
if (elHintToggle) {
  elHintToggle.addEventListener('mouseenter', () => {
    playHoverSound();
  });
  elHintToggle.addEventListener('click', () => {
    playClickSound();
    elHintUsed = true;
    if (elHintContent) {
      elHintContent.classList.toggle('hidden');
    }
  });
}

// Bind combine and clear
if (elCombineBtn) {
  elCombineBtn.addEventListener('mouseenter', () => { playHoverSound(); });
  elCombineBtn.addEventListener('click', () => {
    checkReaction();
  });
}

if (elClearBtn) {
  elClearBtn.addEventListener('mouseenter', () => { playHoverSound(); });
  elClearBtn.addEventListener('click', () => {
    playClickSound();
    clearBeaker();
  });
}

// Bind element dispensers
elDispenserBtns.forEach(btn => {
  btn.addEventListener('mouseenter', () => { playHoverSound(); });
  btn.addEventListener('click', () => {
    const symbol = btn.getAttribute('data-symbol');
    playClickSound();
    addAtomToBeaker(symbol);
  });
});

// Leaderboard functions
function getElementsLeaderboard() {
  const saved = localStorage.getItem('fen_elements_leaderboard');
  if (saved) {
    try { return JSON.parse(saved); } catch(e) {}
  }
  return [];
}

function saveElementsScoreAndShowLeaderboard() {
  const formattedDate = new Date().toLocaleDateString('tr-TR');
  const scores = getElementsLeaderboard();
  
  const record = {
    name: elGroupName,
    score: elScore,
    date: formattedDate,
    currentPlayer: true
  };
  
  scores.push(record);
  scores.sort((a, b) => b.score - a.score);
  
  const topScores = scores.slice(0, 8);
  localStorage.setItem('fen_elements_leaderboard', JSON.stringify(topScores));
  
  if (elGameoverMessage) {
    elGameoverMessage.textContent = `Kazanılan Toplam Skor: ${elScore} Puan`;
  }
  
  if (elLeaderboardBody) {
    elLeaderboardBody.innerHTML = '';
    if (topScores.length === 0) {
      elLeaderboardBody.innerHTML = `<tr><td colspan="3" style="text-align: center; color: var(--text-secondary);">Henüz kaydedilmiş grup skoru yok.</td></tr>`;
    } else {
      topScores.forEach((rec, idx) => {
        const row = document.createElement('tr');
        if (rec.currentPlayer) {
          row.classList.add('highlight-row');
        }
        row.innerHTML = `
          <td>${idx + 1}</td>
          <td>${rec.name}</td>
          <td>${rec.score} Puan</td>
        `;
        elLeaderboardBody.appendChild(row);
      });
    }
  }
  
  if (elGameoverPanel) {
    elGameoverPanel.classList.add('active');
  }
}

// Gameover actions
if (elRestartBtn) {
  elRestartBtn.addEventListener('click', () => {
    playClickSound();
    if (elGameoverPanel) elGameoverPanel.classList.remove('active');
    switchScreen('main-menu-screen');
    
    const globalOverlay = document.getElementById('global-name-overlay');
    const globalInput = document.getElementById('global-player-name-input');
    if (globalOverlay && globalInput) {
      globalInput.value = '';
      globalOverlay.classList.add('active');
      globalInput.focus();
    }
  });
}

if (elExitBtn) {
  elExitBtn.addEventListener('click', () => {
    playClickSound();
    if (elGameoverPanel) elGameoverPanel.classList.remove('active');
    switchScreen('main-menu-screen');
  });
}

// --- PERIODIC TABLE MODAL EVENT BINDINGS & DYNAMIC RENDER ---
const elPeriodicModal = document.getElementById('el-periodic-modal');
const elOpenPeriodicBtn = document.getElementById('el-open-periodic-btn');
const elClosePeriodicBtn = document.getElementById('close-periodic-modal');

function renderPeriodicTable() {
  const gridContainer = document.getElementById('el-periodic-grid');
  if (!gridContainer) return;
  
  gridContainer.innerHTML = '';
  
  ALL_ELEMENTS.forEach(el => {
    const btn = document.createElement('button');
    btn.className = 'periodic-element-btn';
    btn.setAttribute('data-symbol', el.sym);
    
    // Set grid coordinates
    btn.style.gridColumn = el.group;
    btn.style.gridRow = el.period;
    
    // Set custom CSS variables for coloring
    btn.style.setProperty('--el-color', el.color);
    btn.style.setProperty('--el-rgb', el.rgb);
    
    // Add separation margin-top for Lanthanide (row 8) and Actinide (row 9)
    if (el.period === 8 || el.period === 9) {
      btn.style.marginTop = '20px';
    }
    
    btn.innerHTML = `
      <span class="p-num">${el.num}</span>
      <span class="p-sym">${el.sym}</span>
      <span class="p-name">${el.name}</span>
    `;
    
    btn.addEventListener('mouseenter', () => {
      playHoverSound();
    });
    
    btn.addEventListener('click', () => {
      playClickSound();
      addAtomToBeaker(el.sym);
    });
    
    gridContainer.appendChild(btn);
  });
}

// Initial render of the periodic table
renderPeriodicTable();

if (elOpenPeriodicBtn && elPeriodicModal) {
  elOpenPeriodicBtn.addEventListener('click', () => {
    playClickSound();
    elPeriodicModal.classList.add('active');
  });
}

if (elClosePeriodicBtn && elPeriodicModal) {
  elClosePeriodicBtn.addEventListener('click', () => {
    playClickSound();
    elPeriodicModal.classList.remove('active');
  });
}

if (elPeriodicModal) {
  elPeriodicModal.addEventListener('click', (e) => {
    if (e.target === elPeriodicModal) {
      playClickSound();
      elPeriodicModal.classList.remove('active');
    }
  });
}
