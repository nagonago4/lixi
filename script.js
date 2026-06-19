// --- GAME STATE & CONSTANTS ---
const ENVELORES_COUNT = 10;
const ENVELOPE_COORDS = [
  { x: 22, y: 25 }, // Top-left branch
  { x: 45, y: 15 }, // Top-center branch
  { x: 68, y: 22 }, // Top-right branch
  { x: 12, y: 44 }, // Mid-left branch
  { x: 34, y: 38 }, // Mid-center-left branch
  { x: 55, y: 36 }, // Mid-center-right branch
  { x: 80, y: 42 }, // Mid-right branch
  { x: 26, y: 60 }, // Low-left branch
  { x: 48, y: 63 }, // Low-center branch
  { x: 72, y: 56 }  // Low-right branch
];

const TRACKS = [
  { file: 'assets/nang_xuan_ben_them.mp3', name: 'Nắng Xuân Bên Thềm 🌸' },
  { file: 'assets/tet_vui_reo_ca.mp3', name: 'Tết Vui Reo Ca 🏮' }
];

// Story scenes dataset
const STORY_SCENES = [
  {
    image: 'assets/s1.png',
    text: 'Một buổi sáng đầu xuân, ánh nắng ấm áp lan tỏa khắp khu rừng. Sóc nhỏ thức dậy với một niềm vui sướng tột cùng. Tết đã đến thật rồi! Sóc nhỏ đã chuẩn bị những gói hạt dẻ nướng thơm phức để mang đến chúc Tết các bạn trong rừng. 🌰'
  },
  {
    image: 'assets/s2.png',
    text: 'Điểm đến đầu tiên là nhà của Thỏ con. "Chúc Thỏ con năm mới vui vẻ, hay ăn chóng lớn nhé!" – Sóc nhỏ nói. Thỏ con nhận chiếc bao lì xì đỏ thắm, đôi mắt to tròn lấp lánh niềm vui. "Cảm ơn Sóc nhỏ nhiều nha!" 🐰🧧'
  },
  {
    image: 'assets/s4.png', // Using s4.png because s3.png is not uploaded
    text: 'Sau đó, cả hai cùng đến nhà Gấu nâu. "Tết này tớ gói được những chiếc bánh chưng nhỏ xíu này đấy, các bạn ăn thử xem sao!" – Gấu nâu hãnh diện khoe. Ba người bạn cùng nhau ngồi quây quần, thưởng thức món bánh chưng dẻo thơm và kể cho nhau nghe những câu chuyện vui về năm cũ. 🐻🎋'
  },
  {
    image: 'assets/s5.png', // Using s5.png because s3.png is not uploaded
    text: 'Khi màn đêm buông xuống, ba người bạn cùng nhau leo lên đỉnh đồi. Dưới bầu trời đêm đầy sao, những màn pháo hoa rực rỡ sắc màu bùng nổ, báo hiệu một năm mới đã bắt đầu. Họ cùng nhau ước những điều tốt đẹp nhất và cười vang, hạnh phúc vì được cùng nhau đón giao thừa. 🎆✨'
  }
];

const DEFAULT_QUESTIONS = [
  {
    id: 1,
    text: "Con gì gáy 'Ò ó o' gọi bé thức dậy vào buổi sáng?",
    options: ["Con mèo 🐱", "Con chó 🐶", "Con gà trống 🐓", "Con vịt 🦆"],
    correct: 2,
    image: ""
  },
  {
    id: 2,
    text: "Quả gì chín có màu đỏ thơm ngon, có nhiều hạt nhỏ li ti bám ngoài vỏ?",
    options: ["Quả dâu tây 🍓", "Quả chuối 🍌", "Quả cam 🍊", "Quả táo 🍎"],
    correct: 0,
    image: ""
  },
  {
    id: 3,
    text: "Khi đi học về hoặc gặp người lớn, bé ngoan nên làm gì?",
    options: [
      "Chạy đi chơi ngay 🏃‍♂️",
      "Chào hỏi lễ phép khoanh tay 🙇‍♂️",
      "Khóc nhè đòi quà 😢",
      "Không nói gì cả 🤫"
    ],
    correct: 1,
    image: ""
  },
  {
    id: 4,
    text: "Bé hãy chọn hình tròn giống như chiếc bánh xe?",
    options: ["Hình vuông ⏹️", "Hình tròn 🔴", "Hình tam giác 🔺", "Hình chữ nhật ▮"],
    correct: 1,
    image: ""
  },
  {
    id: 5,
    text: "Con vật nào thích ăn cà rốt và có đôi tai dài chạy rất nhanh?",
    options: ["Con thỏ 🐰", "Con mèo 🐱", "Con rùa 🐢", "Con khỉ 🐵"],
    correct: 0,
    image: ""
  }
];

const REWARDS = [
  "Chúc bé một năm mới chăm ngoan học giỏi, nghe lời cha mẹ! 🌸",
  "Chúc bé mau ăn chóng lớn, khỏe mạnh dẻo dai! 🏃‍♂️",
  "Chúc bé luôn vui vẻ, cười tươi như hoa mai nở! 😊",
  "Chúc bé nhận được thật nhiều tình yêu thương và sticker bé ngoan! ⭐",
  "Chúc bé năm mới luôn bình an, học được nhiều điều hay! 📚"
];

// App Data State
let questions = [];
let clickedEnvelopes = [];
let stars = 0;
let currentTrackIndex = 0;
let currentQuestion = null;
let currentLixiElement = null;
let currentSceneIndex = 0; // Active scene in Story mode

// UI Elements cache
const bgMusic = document.getElementById('bg-music');
const startScreen = document.getElementById('start-screen');
const mainScreen = document.getElementById('main-screen');
const storyScreen = document.getElementById('story-screen');
const btnStart = document.getElementById('btn-start');
const lixiOverlay = document.getElementById('lixi-overlay');
const starCount = document.getElementById('star-count');
const btnAdminTrigger = document.getElementById('btn-admin-trigger');

// Story elements cache
const storyBg = document.getElementById('story-bg');
const storyText = document.getElementById('story-text');
const btnStoryPrev = document.getElementById('btn-story-prev');
const btnStoryNext = document.getElementById('btn-story-next');
const btnStorySkip = document.getElementById('btn-story-skip');
const progressDots = document.querySelectorAll('.progress-dot');

// Music elements
const btnMusicDisk = document.getElementById('btn-music-disk');
const musicPanel = document.getElementById('music-panel');
const btnMusicPrev = document.getElementById('btn-music-prev');
const btnMusicPlay = document.getElementById('btn-music-play');
const btnMusicNext = document.getElementById('btn-music-next');
const volumeSlider = document.getElementById('volume-slider');
const trackNameText = document.getElementById('track-name');

// Dialog elements
const questionDialog = document.getElementById('question-dialog');
const questionImageContainer = document.getElementById('question-image-container');
const questionImage = document.getElementById('question-image');
const questionTextBox = document.getElementById('question-text');
const optionButtons = document.querySelectorAll('.option-btn');
const feedbackHint = document.getElementById('feedback-hint');

const rewardDialog = document.getElementById('reward-dialog');
const rewardMessageText = document.getElementById('reward-message');
const btnCloseReward = document.getElementById('btn-close-reward');

const adminDialog = document.getElementById('admin-dialog');
const adminLockScreen = document.getElementById('admin-lock-screen');
const adminDashboard = document.getElementById('admin-dashboard');
const btnCloseAdmin = document.getElementById('btn-close-admin');
const tabBtnList = document.getElementById('tab-btn-list');
const tabBtnForm = document.getElementById('tab-btn-form');
const btnResetDb = document.getElementById('btn-reset-db');
const panelList = document.getElementById('panel-list');
const panelForm = document.getElementById('panel-form');
const questionsListBody = document.getElementById('questions-list-body');
const questionEditorForm = document.getElementById('question-editor-form');

// Keypad elements
const keypadButtons = document.querySelectorAll('.keypad-btn');
const passcodeDots = document.querySelectorAll('.passcode-dots .dot');
const lockFeedback = document.getElementById('lock-feedback');

// --- SYNTHESIZED SOUND EFFECTS (Web Audio API) ---
let audioCtx = null;

function initAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function playSound(type) {
  initAudioContext();
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  const now = audioCtx.currentTime;

  switch (type) {
    case 'click':
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now); // A4
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
      break;

    case 'correct':
      // Cheerful arpeggio C5 -> E5 -> G5
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.setValueAtTime(0.12, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      
      osc.start(now);
      osc.stop(now + 0.35);
      break;

    case 'incorrect':
      // Gentle boing buzzer
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, now);
      osc.frequency.linearRampToValueAtTime(90, now + 0.25);
      
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      
      osc.start(now);
      osc.stop(now + 0.25);
      break;

    case 'sparkle':
      // Magic sparkle sound for drawing envelopes
      const playTone = (freq, startTime, duration) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, startTime);
        g.gain.setValueAtTime(0.06, startTime);
        g.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(startTime);
        o.stop(startTime + duration);
      };
      
      playTone(880, now, 0.12);
      playTone(1046.50, now + 0.06, 0.12);
      playTone(1318.51, now + 0.12, 0.12);
      playTone(1567.98, now + 0.18, 0.2);
      break;
  }
}

// --- QUESTIONS DATABASE MANAGER ---
function loadQuestions() {
  const data = localStorage.getItem('lucky_money_questions');
  if (data) {
    questions = JSON.parse(data);
  } else {
    // Seed default questions
    questions = [...DEFAULT_QUESTIONS];
    saveQuestions();
  }
}

function saveQuestions() {
  localStorage.setItem('lucky_money_questions', JSON.stringify(questions));
}

// --- MUSIC PLAYER CONTROLLER ---
function initMusic() {
  // Load volume settings
  const savedVolume = localStorage.getItem('lucky_money_music_volume');
  if (savedVolume !== null) {
    bgMusic.volume = parseFloat(savedVolume);
    volumeSlider.value = savedVolume;
  } else {
    bgMusic.volume = 0.4;
    volumeSlider.value = 0.4;
  }

  // Load last track settings
  const savedTrackIndex = localStorage.getItem('lucky_money_music_track');
  if (savedTrackIndex !== null) {
    currentTrackIndex = parseInt(savedTrackIndex, 10);
  } else {
    currentTrackIndex = 0;
  }

  setupTrack(currentTrackIndex);

  // Audio ended listener -> alternate tracks automatically
  bgMusic.addEventListener('ended', () => {
    nextTrack();
  });
}

function setupTrack(index) {
  bgMusic.src = TRACKS[index].file;
  trackNameText.textContent = TRACKS[index].name;
  localStorage.setItem('lucky_money_music_track', index);
}

function playMusic() {
  bgMusic.play().then(() => {
    btnMusicDisk.classList.add('spinning');
    btnMusicDisk.classList.remove('paused');
    document.getElementById('btn-music-play').textContent = '⏸️';
  }).catch(err => {
    console.log("Autoplay blocked or audio failed to load: ", err);
  });
}

function pauseMusic() {
  bgMusic.pause();
  btnMusicDisk.classList.remove('spinning');
  btnMusicDisk.classList.add('paused');
  document.getElementById('btn-music-play').textContent = '▶️';
}

function togglePlay() {
  if (bgMusic.paused) {
    playMusic();
  } else {
    pauseMusic();
  }
}

function nextTrack() {
  currentTrackIndex = (currentTrackIndex + 1) % TRACKS.length;
  setupTrack(currentTrackIndex);
  playMusic();
}

function prevTrack() {
  currentTrackIndex = (currentTrackIndex - 1 + TRACKS.length) % TRACKS.length;
  setupTrack(currentTrackIndex);
  playMusic();
}

// Setup event listeners for audio player
btnMusicDisk.addEventListener('click', () => {
  playSound('click');
  musicPanel.classList.toggle('active');
});

btnMusicPlay.addEventListener('click', () => {
  playSound('click');
  togglePlay();
});

btnMusicNext.addEventListener('click', () => {
  playSound('click');
  nextTrack();
});

btnMusicPrev.addEventListener('click', () => {
  playSound('click');
  prevTrack();
});

volumeSlider.addEventListener('input', (e) => {
  const vol = parseFloat(e.target.value);
  bgMusic.volume = vol;
  localStorage.setItem('lucky_money_music_volume', vol);
});

// Close music panel when clicking outside the widget
document.addEventListener('click', (e) => {
  const widget = document.getElementById('music-widget');
  if (!widget.contains(e.target)) {
    musicPanel.classList.remove('active');
  }
});

// --- LIXI GAMEPLAY ENGINE ---
function renderTree() {
  lixiOverlay.innerHTML = '';
  
  if (questions.length === 0) {
    lixiOverlay.innerHTML = '<div style="position:absolute; width:100%; text-align:center; top:40%; color:#fff; font-size:1.3rem; font-weight:700; text-shadow:0 2px 4px rgba(0,0,0,0.5)">Cây đào chưa có bao lì xì. Phụ huynh nhấn ⚙️ để cấu hình nhé!</div>';
    return;
  }

  // Determine active count (up to 10 matching envelope positions)
  const activeCount = Math.min(questions.length, ENVELOPE_COORDS.length);

  for (let i = 0; i < activeCount; i++) {
    // If this envelope index has already been drawn in the current session, skip it
    if (clickedEnvelopes.includes(i)) continue;

    const lixi = document.createElement('div');
    lixi.className = `lixi-item delay-${(i % 5) + 1}`;
    lixi.style.left = `${ENVELOPE_COORDS[i].x}%`;
    lixi.style.top = `${ENVELOPE_COORDS[i].y}%`;
    lixi.dataset.index = i;
    
    // Assign a question from the database.
    // If questions count is less than activeCount, we repeat them.
    const qIndex = i % questions.length;
    lixi.dataset.questionId = questions[qIndex].id;

    lixi.addEventListener('click', (e) => {
      e.stopPropagation();
      drawLixi(lixi);
    });

    lixiOverlay.appendChild(lixi);
  }
}

function drawLixi(lixiElement) {
  playSound('sparkle');
  
  currentLixiElement = lixiElement;
  const questionId = parseInt(lixiElement.dataset.questionId, 10);
  currentQuestion = questions.find(q => q.id === questionId);
  
  // Transition animation: Detach and zoom in
  lixiElement.classList.add('zooming-in');
  
  setTimeout(() => {
    // Open Question dialog
    showQuestion(currentQuestion);
  }, 800);
}

function showQuestion(q) {
  // Clear any existing feedbacks or states
  feedbackHint.textContent = '';
  feedbackHint.className = 'feedback-hint';
  
  optionButtons.forEach(btn => {
    btn.className = btn.className.replace(' correct-glow', '').replace(' incorrect-shake', '');
    btn.disabled = false;
  });

  // Set up Question Text
  questionTextBox.textContent = q.text;

  // Set up Question Image (base64)
  if (q.image) {
    questionImage.src = q.image;
    questionImageContainer.classList.remove('hidden');
  } else {
    questionImage.src = '';
    questionImageContainer.classList.add('hidden');
  }

  // Set up option texts
  optionButtons.forEach((btn, index) => {
    const textSpan = btn.querySelector('.option-text');
    if (q.options[index]) {
      textSpan.textContent = q.options[index];
      btn.style.display = 'flex'; // show active option
    } else {
      btn.style.display = 'none'; // hide if question has fewer than 4 choices
    }
  });

  questionDialog.showModal();
}

// Answer Button click listeners
optionButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const selectedIndex = parseInt(btn.dataset.index, 10);
    
    if (selectedIndex === currentQuestion.correct) {
      handleCorrectAnswer(btn);
    } else {
      handleIncorrectAnswer(btn);
    }
  });
});

function handleCorrectAnswer(clickedBtn) {
  playSound('correct');
  
  // Highlight correct state
  clickedBtn.classList.add('correct-glow');
  optionButtons.forEach(btn => btn.disabled = true);
  feedbackHint.textContent = "Bé trả lời xuất sắc quá! 🎉";
  feedbackHint.className = 'feedback-hint correct';
  
  // Shower confetti!
  startConfetti();

  // Draw envelope complete - record index so it is removed from tree
  if (currentLixiElement) {
    const lixiIndex = parseInt(currentLixiElement.dataset.index, 10);
    clickedEnvelopes.push(lixiIndex);
    currentLixiElement.classList.add('drawn');
  }

  setTimeout(() => {
    questionDialog.close();
    showReward();
  }, 1600);
}

function handleIncorrectAnswer(clickedBtn) {
  playSound('incorrect');
  
  // Highlight incorrect choice
  clickedBtn.classList.add('incorrect-shake');
  feedbackHint.textContent = "Bé hãy suy nghĩ và chọn lại nhé! 🌟";
  feedbackHint.className = 'feedback-hint incorrect';

  // Temporary shake block, then let them try again
  setTimeout(() => {
    clickedBtn.classList.remove('incorrect-shake');
  }, 1000);
}

function showReward() {
  // Select a random wish message
  const randomIndex = Math.floor(Math.random() * REWARDS.length);
  rewardMessageText.textContent = REWARDS[randomIndex];
  
  // Update stars
  stars += 1;
  starCount.textContent = stars;
  
  rewardDialog.showModal();
}

// Close reward screen and return to tree
btnCloseReward.addEventListener('click', () => {
  playSound('click');
  rewardDialog.close();
  
  // Re-render tree to remove drawn envelopes
  renderTree();
  
  // Check if tree is completely empty
  const activeCount = Math.min(questions.length, ENVELOPE_COORDS.length);
  if (clickedEnvelopes.length >= activeCount) {
    setTimeout(() => {
      alert("Bé thật xuất sắc! Đã nhận hết toàn bộ phong bao lì xì. Cây đào sẽ nở hoa ra bao mới nhé! 🌸");
      clickedEnvelopes = [];
      renderTree();
    }, 400);
  }
});

// --- CANVAS CONFETTI PARTICLE SYSTEM ---
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let confettiAnimationFrameId = null;

function resizeCanvas() {
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
}

class ConfettiParticle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = -15 - Math.random() * 25;
    this.size = Math.random() * 8 + 6;
    this.color = `hsl(${Math.random() * 360}, 90%, 60%)`;
    this.speedX = Math.random() * 4 - 2;
    this.speedY = Math.random() * 5 + 4;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 6 - 3;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
  }
  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.fillStyle = this.color;
    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
  }
}

function startConfetti() {
  resizeCanvas();
  particles = [];
  for (let i = 0; i < 90; i++) {
    particles.push(new ConfettiParticle());
  }
  if (confettiAnimationFrameId) cancelAnimationFrame(confettiAnimationFrameId);
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let active = false;
  
  particles.forEach(p => {
    p.update();
    p.draw();
    if (p.y < canvas.height) active = true;
  });

  if (active) {
    confettiAnimationFrameId = requestAnimationFrame(animateConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

window.addEventListener('resize', resizeCanvas);

// --- ADMIN SYSTEM & PASSCODE AUTH ---
let enteredPasscode = [];

btnAdminTrigger.addEventListener('click', () => {
  playSound('click');
  adminDialog.showModal();
});

// Keypad event handling
keypadButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    playSound('click');
    
    if (btn.classList.contains('btn-clear')) {
      resetPasscode();
      return;
    }

    if (btn.classList.contains('btn-close-lock')) {
      adminDialog.close();
      return;
    }

    // Number key
    const num = btn.textContent;
    if (enteredPasscode.length < 4) {
      enteredPasscode.push(num);
      updatePasscodeDots();
      
      if (enteredPasscode.length === 4) {
        verifyPasscode();
      }
    }
  });
});

function updatePasscodeDots() {
  passcodeDots.forEach((dot, index) => {
    if (index < enteredPasscode.length) {
      dot.classList.add('filled');
    } else {
      dot.classList.remove('filled');
    }
  });
}

function resetPasscode() {
  enteredPasscode = [];
  updatePasscodeDots();
  lockFeedback.textContent = '';
}

function verifyPasscode() {
  const code = enteredPasscode.join('');
  if (code === '1234') {
    // Unlock and switch to Admin panel
    adminLockScreen.classList.remove('active');
    adminDashboard.classList.add('active');
    resetPasscode();
    initAdminPanel();
  } else {
    // Fail verification
    playSound('incorrect');
    lockFeedback.textContent = 'Mật mã sai rồi! Bé đừng quậy nhé 😉';
    
    // Add shake effect to passcode lock container
    const entryDotsContainer = document.querySelector('.passcode-dots');
    entryDotsContainer.style.animation = 'shake 0.4s ease';
    
    setTimeout(() => {
      entryDotsContainer.style.animation = '';
      resetPasscode();
    }, 1000);
  }
}

// Reset lock on admin close
adminDialog.addEventListener('close', () => {
  adminLockScreen.classList.add('active');
  adminDashboard.classList.remove('active');
  resetPasscode();
});

// Dialog backdrop click light-dismiss fallback
if (!('closedBy' in HTMLDialogElement.prototype)) {
  adminDialog.addEventListener('click', (event) => {
    if (event.target !== adminDialog) return;
    const rect = adminDialog.getBoundingClientRect();
    const isDialogContent = (
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width
    );
    if (!isDialogContent) {
      adminDialog.close();
    }
  });
}

// --- ADMIN PANELS MANAGEMENT ---
let formImageBase64 = '';

function initAdminPanel() {
  renderQuestionsList();
  showTab('list');
  formImageBase64 = '';
  document.getElementById('image-upload-preview').innerHTML = '<span>Chưa có ảnh</span>';
  document.getElementById('btn-remove-form-image').classList.add('hidden');
  questionEditorForm.reset();
  document.getElementById('edit-question-id').value = '';
}

function showTab(tabName) {
  if (tabName === 'list') {
    tabBtnList.classList.add('active');
    tabBtnForm.classList.remove('active');
    panelList.classList.add('active');
    panelForm.classList.remove('active');
  } else {
    tabBtnForm.classList.add('active');
    tabBtnList.classList.remove('active');
    panelForm.classList.add('active');
    panelList.classList.remove('active');
  }
}

tabBtnList.addEventListener('click', () => {
  playSound('click');
  showTab('list');
});

tabBtnForm.addEventListener('click', () => {
  playSound('click');
  questionEditorForm.reset();
  document.getElementById('edit-question-id').value = '';
  formImageBase64 = '';
  document.getElementById('image-upload-preview').innerHTML = '<span>Chưa có ảnh</span>';
  document.getElementById('btn-remove-form-image').classList.add('hidden');
  showTab('form');
});

btnCloseAdmin.addEventListener('click', () => {
  playSound('click');
  adminDialog.close();
});

btnResetDb.addEventListener('click', () => {
  playSound('click');
  if (confirm("Bạn có chắc chắn muốn khôi phục lại các câu hỏi mặc định? Hành động này sẽ xóa toàn bộ câu hỏi tự thêm.")) {
    questions = [...DEFAULT_QUESTIONS];
    saveQuestions();
    clickedEnvelopes = [];
    renderQuestionsList();
    renderTree();
  }
});

// Image File upload handler
const fileInput = document.getElementById('form-question-image');
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(evt) {
    formImageBase64 = evt.target.result;
    const previewContainer = document.getElementById('image-upload-preview');
    previewContainer.innerHTML = `<img src="${formImageBase64}" alt="Xem trước">`;
    document.getElementById('btn-remove-form-image').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

// Remove Image from form handler
document.getElementById('btn-remove-form-image').addEventListener('click', () => {
  playSound('click');
  formImageBase64 = '';
  fileInput.value = '';
  document.getElementById('image-upload-preview').innerHTML = '<span>Chưa có ảnh</span>';
  document.getElementById('btn-remove-form-image').classList.add('hidden');
});

// Cancel edit button handler
document.getElementById('btn-cancel-edit').addEventListener('click', () => {
  playSound('click');
  questionEditorForm.reset();
  document.getElementById('edit-question-id').value = '';
  showTab('list');
});

// Save Question form submit handler
questionEditorForm.addEventListener('submit', (e) => {
  e.preventDefault();
  playSound('click');

  const editId = document.getElementById('edit-question-id').value;
  const questionText = document.getElementById('form-question-text').value;
  const opt0 = document.getElementById('form-opt-0').value;
  const opt1 = document.getElementById('form-opt-1').value;
  const opt2 = document.getElementById('form-opt-2').value;
  const opt3 = document.getElementById('form-opt-3').value;
  const correctVal = parseInt(document.getElementById('form-correct-answer').value, 10);

  if (editId) {
    // Edit existing question
    const qIndex = questions.findIndex(q => q.id === parseInt(editId, 10));
    if (qIndex !== -1) {
      questions[qIndex].text = questionText;
      questions[qIndex].options = [opt0, opt1, opt2, opt3];
      questions[qIndex].correct = correctVal;
      questions[qIndex].image = formImageBase64;
    }
  } else {
    // Add new question
    const newId = questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 1;
    const newQ = {
      id: newId,
      text: questionText,
      options: [opt0, opt1, opt2, opt3],
      correct: correctVal,
      image: formImageBase64
    };
    questions.push(newQ);
  }

  saveQuestions();
  renderQuestionsList();
  renderTree();
  
  // Reset form and switch tab
  questionEditorForm.reset();
  document.getElementById('edit-question-id').value = '';
  formImageBase64 = '';
  document.getElementById('image-upload-preview').innerHTML = '<span>Chưa có ảnh</span>';
  document.getElementById('btn-remove-form-image').classList.add('hidden');
  
  showTab('list');
});

function renderQuestionsList() {
  questionsListBody.innerHTML = '';
  
  questions.forEach(q => {
    const tr = document.createElement('tr');
    
    // Image column
    const tdImg = document.createElement('td');
    if (q.image) {
      tdImg.innerHTML = `<img class="q-img-preview" src="${q.image}" alt="Lớp học">`;
    } else {
      tdImg.innerHTML = `<span class="q-img-none">Không ảnh</span>`;
    }
    
    // Question text column
    const tdText = document.createElement('td');
    tdText.textContent = q.text;
    tdText.style.fontWeight = '600';
    
    // Correct Answer column
    const tdCorrect = document.createElement('td');
    const correctLabel = ['A', 'B', 'C', 'D'][q.correct];
    tdCorrect.textContent = `${correctLabel}: ${q.options[q.correct]}`;
    tdCorrect.style.color = '#388e3c';
    tdCorrect.style.fontWeight = '700';

    // Actions column
    const tdAction = document.createElement('td');
    
    const btnEdit = document.createElement('button');
    btnEdit.className = 'btn-edit-small';
    btnEdit.textContent = 'Sửa ✏️';
    btnEdit.addEventListener('click', () => editQuestion(q));
    
    const btnDelete = document.createElement('button');
    btnDelete.className = 'btn-delete-small';
    btnDelete.textContent = 'Xóa 🗑️';
    btnDelete.addEventListener('click', () => deleteQuestion(q.id));
    
    tdAction.appendChild(btnEdit);
    tdAction.appendChild(btnDelete);

    tr.appendChild(tdImg);
    tr.appendChild(tdText);
    tr.appendChild(tdCorrect);
    tr.appendChild(tdAction);
    
    questionsListBody.appendChild(tr);
  });
}

function editQuestion(q) {
  playSound('click');
  
  document.getElementById('edit-question-id').value = q.id;
  document.getElementById('form-question-text').value = q.text;
  document.getElementById('form-opt-0').value = q.options[0];
  document.getElementById('form-opt-1').value = q.options[1];
  document.getElementById('form-opt-2').value = q.options[2];
  document.getElementById('form-opt-3').value = q.options[3];
  document.getElementById('form-correct-answer').value = q.correct;
  
  formImageBase64 = q.image || '';
  if (formImageBase64) {
    document.getElementById('image-upload-preview').innerHTML = `<img src="${formImageBase64}" alt="Xem trước">`;
    document.getElementById('btn-remove-form-image').classList.remove('hidden');
  } else {
    document.getElementById('image-upload-preview').innerHTML = '<span>Chưa có ảnh</span>';
    document.getElementById('btn-remove-form-image').classList.add('hidden');
  }

  showTab('form');
}

function deleteQuestion(id) {
  playSound('click');
  if (confirm("Bạn có thực sự muốn xóa câu hỏi này không?")) {
    questions = questions.filter(q => q.id !== id);
    saveQuestions();
    clickedEnvelopes = [];
    renderQuestionsList();
    renderTree();
  }
}

// --- STORY ENGINE ---
function startStory() {
  // Hide start screen, show story screen
  startScreen.classList.remove('active');
  storyScreen.classList.add('active');
  
  // Load questions database ahead
  loadQuestions();

  // Initialize and play background music
  initMusic();
  playMusic();

  // Display first scene
  showStoryScene(0);
}

function showStoryScene(index) {
  currentSceneIndex = index;
  
  // Smoothly set background image and text
  storyBg.style.backgroundImage = `url('${STORY_SCENES[index].image}')`;
  storyText.textContent = STORY_SCENES[index].text;
  
  // Update progress dots indicator
  progressDots.forEach((dot, dotIdx) => {
    if (dotIdx === index) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });

  // Navigation button states
  if (index === 0) {
    btnStoryPrev.classList.add('hidden');
  } else {
    btnStoryPrev.classList.remove('hidden');
  }

  if (index === STORY_SCENES.length - 1) {
    btnStoryNext.textContent = "VÀO GAME 🎮";
    btnStoryNext.classList.add('btn-story-enter');
  } else {
    btnStoryNext.textContent = "Tiếp theo ➡";
    btnStoryNext.classList.remove('btn-story-enter');
  }
}

function enterMainGame() {
  // Transition screen
  storyScreen.classList.remove('active');
  mainScreen.classList.add('active');

  // Render envelopes tree
  renderTree();
}

// Story Screen event listeners
btnStoryPrev.addEventListener('click', () => {
  playSound('click');
  if (currentSceneIndex > 0) {
    showStoryScene(currentSceneIndex - 1);
  }
});

btnStoryNext.addEventListener('click', () => {
  playSound('click');
  if (currentSceneIndex < STORY_SCENES.length - 1) {
    showStoryScene(currentSceneIndex + 1);
  } else {
    enterMainGame();
  }
});

btnStorySkip.addEventListener('click', () => {
  playSound('click');
  enterMainGame();
});

// Click on progress dots to navigate directly
progressDots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    playSound('click');
    showStoryScene(index);
  });
  // Enable clicking the dots
  dot.style.cursor = 'pointer';
});

// --- GAME INITIATION ENGINE ---
btnStart.addEventListener('click', () => {
  // Play start sounds
  initAudioContext();
  playSound('sparkle');
  
  // Start the story narration
  startStory();
});
