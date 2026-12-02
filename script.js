// Ilustrasi SVG karakter beruang pink & amplop agar langsung tampil tanpa link eksternal
// (Bisa diganti tag <img src="nama-file.png"> jika punya aset gambar sendiri)
const ILLUSTRATIONS = {
  peekBear: `
    <svg viewBox="0 0 180 200" width="165" height="185">
      <!-- Dinding tempat mengintip -->
      <rect x="26" y="12" width="10" height="176" rx="5" fill="#d95388" opacity="0.35"/>
      <!-- Badan & Telinga -->
      <circle cx="72" cy="52" r="18" fill="#c93b76"/>
      <circle cx="72" cy="52" r="10" fill="#f7a8c8"/>
      <ellipse cx="76" cy="138" rx="34" ry="42" fill="#d4427e"/>
      <ellipse cx="82" cy="140" rx="20" ry="26" fill="#f8b4d0"/>
      <!-- Kepala -->
      <circle cx="88" cy="74" r="36" fill="#d4427e"/>
      <!-- Topi Pink -->
      <path d="M54 54 Q88 28 122 54 Z" fill="#f28bb6"/>
      <ellipse cx="88" cy="55" rx="44" ry="9" fill="#e66c9f"/>
      <!-- Moncong & Hidung -->
      <ellipse cx="96" cy="82" rx="18" ry="14" fill="#fbe0ec"/>
      <ellipse cx="98" cy="76" rx="8" ry="5.5" fill="#7a1c42"/>
      <!-- Mata & Alis -->
      <circle cx="82" cy="68" r="3.5" fill="#2b1420"/>
      <circle cx="106" cy="68" r="3.5" fill="#2b1420"/>
      <path d="M76 61 Q82 58 87 61" stroke="#5e1936" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M101 61 Q106 58 112 61" stroke="#5e1936" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <!-- Senyum kecil -->
      <path d="M90 87 Q97 93 104 87" stroke="#7a1c42" stroke-width="2.3" fill="none" stroke-linecap="round"/>
      <!-- Syal -->
      <rect x="56" y="102" width="56" height="16" rx="8" fill="#f28bb6"/>
      <rect x="58" y="114" width="16" height="36" rx="7" fill="#e66c9f"/>
      <!-- Tangan memegang dinding -->
      <circle cx="42" cy="96" r="11" fill="#d4427e"/>
      <circle cx="42" cy="136" r="11" fill="#d4427e"/>
    </svg>
  `,
  envelope: `
    <svg viewBox="0 0 220 180" width="200" height="165">
      <g transform="rotate(-6 110 90)">
        <!-- Badan Amplop Navy -->
        <rect x="25" y="45" width="170" height="110" rx="14" fill="#2c3554" stroke="#f7b2cf" stroke-width="3"/>
        <!-- Kertas Surat -->
        <rect x="44" y="24" width="132" height="82" rx="8" fill="#fff7fa"/>
        <text x="110" y="54" text-anchor="middle" font-family="Playfair Display, serif" font-style="italic" font-size="13" fill="#c93b76">Untuk Sayangku</text>
        <line x1="64" y1="68" x2="156" y2="68" stroke="#f3bfd6" stroke-width="2"/>
        <!-- Lipatan Amplop -->
        <polygon points="25,52 110,108 195,52 195,155 25,155" fill="#374269"/>
        <polygon points="25,155 110,98 195,155" fill="#252d47"/>
        <!-- Pita Merah & Segel Hati -->
        <path d="M25 104 L195 104" stroke="#e6396b" stroke-width="8"/>
        <path d="M110 88 C102 78, 88 84, 96 98 L110 112 L124 98 C132 84, 118 78, 110 88 Z" fill="#ff2a6d"/>
        <!-- Dekorasi Bunga Kecil -->
        <circle cx="44" cy="136" r="6" fill="#ff9ec7"/>
        <circle cx="176" cy="136" r="6" fill="#ff9ec7"/>
        <circle cx="56" cy="144" r="4" fill="#ffffff"/>
        <circle cx="164" cy="144" r="4" fill="#ffffff"/>
      </g>
    </svg>
  `,
  sadBear: `
    <svg viewBox="0 0 180 180" width="155" height="155">
      <!-- Badan -->
      <ellipse cx="90" cy="122" rx="44" ry="42" fill="#c93b76"/>
      <ellipse cx="90" cy="126" rx="26" ry="26" fill="#f7a8c8"/>
      <!-- Telinga -->
      <circle cx="56" cy="56" r="16" fill="#b8326a"/>
      <circle cx="124" cy="56" r="16" fill="#b8326a"/>
      <!-- Kepala menunduk -->
      <circle cx="90" cy="82" r="38" fill="#d4427e"/>
      <ellipse cx="90" cy="94" rx="19" ry="14" fill="#fbe0ec"/>
      <ellipse cx="90" cy="88" rx="8" ry="5.5" fill="#7a1c42"/>
      <!-- Mata sedih -->
      <path d="M70 78 Q76 83 82 78" stroke="#2b1420" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M98 78 Q104 83 110 78" stroke="#2b1420" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M83 101 Q90 96 97 101" stroke="#7a1c42" stroke-width="2.3" fill="none" stroke-linecap="round"/>
    </svg>
  `,
  poutBear: `
    <svg viewBox="0 0 180 190" width="155" height="165">
      <!-- Telinga -->
      <circle cx="56" cy="48" r="16" fill="#c93b76"/>
      <circle cx="56" cy="48" r="9" fill="#f7a8c8"/>
      <circle cx="124" cy="48" r="16" fill="#c93b76"/>
      <circle cx="124" cy="48" r="9" fill="#f7a8c8"/>
      <!-- Badan -->
      <ellipse cx="90" cy="132" rx="42" ry="44" fill="#d4427e"/>
      <ellipse cx="90" cy="134" rx="24" ry="28" fill="#f7a8c8"/>
      <!-- Kepala -->
      <circle cx="90" cy="76" r="38" fill="#d4427e"/>
      <ellipse cx="90" cy="86" rx="19" ry="14" fill="#fbe0ec"/>
      <ellipse cx="90" cy="80" rx="8" ry="5.5" fill="#7a1c42"/>
      <!-- Alis Cemberut Gemas -->
      <line x1="70" y1="64" x2="82" y2="69" stroke="#5e1936" stroke-width="3" stroke-linecap="round"/>
      <line x1="110" y1="64" x2="98" y2="69" stroke="#5e1936" stroke-width="3" stroke-linecap="round"/>
      <circle cx="76" cy="73" r="3.5" fill="#2b1420"/>
      <circle cx="104" cy="73" r="3.5" fill="#2b1420"/>
      <path d="M84 94 Q90 90 96 94" stroke="#7a1c42" stroke-width="2.3" fill="none" stroke-linecap="round"/>
      <!-- Tangan Bersedekap -->
      <rect x="52" y="114" width="76" height="22" rx="11" fill="#b8326a"/>
      <rect x="56" y="118" width="68" height="16" rx="8" fill="#e0538e"/>
    </svg>
  `,
  loveBear: `
    <svg viewBox="0 0 200 190" width="165" height="160">
      <!-- Telinga -->
      <circle cx="72" cy="54" r="15" fill="#c93b76"/>
      <circle cx="132" cy="54" r="15" fill="#c93b76"/>
      <!-- Badan -->
      <ellipse cx="102" cy="132" rx="38" ry="42" fill="#d4427e"/>
      <ellipse cx="102" cy="135" rx="22" ry="26" fill="#f7a8c8"/>
      <!-- Kepala -->
      <circle cx="102" cy="78" r="35" fill="#d4427e"/>
      <ellipse cx="102" cy="86" rx="17" ry="13" fill="#fbe0ec"/>
      <ellipse cx="102" cy="81" rx="7" ry="5" fill="#7a1c42"/>
      <circle cx="89" cy="74" r="3.3" fill="#2b1420"/>
      <circle cx="115" cy="74" r="3.3" fill="#2b1420"/>
      <path d="M94 92 Q102 99 110 92" stroke="#7a1c42" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <!-- Papan Hati LOVE YOU -->
      <line x1="48" y1="68" x2="64" y2="132" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
      <path d="M46 36 C36 22, 16 30, 24 48 L46 70 L68 48 C76 30, 56 22, 46 36 Z" fill="#fff0f6" stroke="#ff5c9d" stroke-width="2"/>
      <text x="46" y="46" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="8" fill="#d4427e">LOVE</text>
      <text x="46" y="55" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="8" fill="#d4427e">YOU</text>
      <circle cx="62" cy="122" r="10" fill="#d4427e"/>
    </svg>
  `
};

// Render ilustrasi awal
document.getElementById('art-step-0').innerHTML = ILLUSTRATIONS.peekBear;
document.getElementById('art-envelope').innerHTML = ILLUSTRATIONS.envelope;
document.getElementById('art-step-2').innerHTML = ILLUSTRATIONS.sadBear;
document.getElementById('art-step-3').innerHTML = ILLUSTRATIONS.poutBear;
document.getElementById('art-step-5').innerHTML = ILLUSTRATIONS.loveBear;

// Elemen DOM
const step0 = document.getElementById('step-0');
const mainFlow = document.getElementById('main-flow');
const progressText = document.getElementById('progress-text');
const progressFill = document.getElementById('progress-fill');
const heartsContainer = document.getElementById('hearts-container');
const bgMusic = document.getElementById('bg-music');
const hugModal = document.getElementById('hug-modal');

let heartInterval = null;


// Fungsi membuat satu hati melayang
function spawnHeart(isBurst = false) {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  const size = isBurst ? Math.random() * 18 + 18 : Math.random() * 14 + 14;
  const left = Math.random() * 96;
  const duration = isBurst ? Math.random() * 3 + 3.5 : Math.random() * 4 + 5;

  heart.style.left = `${left}%`;
  heart.style.animationDuration = `${duration}s`;
  heart.innerHTML = `
    <svg width="${size}" height="${size}" viewBox="0 0 32 32">
      <defs>
        <radialGradient id="hg" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#ffc2df"/>
          <stop offset="55%" stop-color="#ff4d94"/>
          <stop offset="100%" stop-color="#d61c68"/>
        </radialGradient>
      </defs>
      <path d="M16 28 C16 28 3 19.5 3 10.5 C3 6.2 6.4 3 10.5 3 C13.1 3 15.2 4.3 16 6.2 C16.8 4.3 18.9 3 21.5 3 C25.6 3 29 6.2 29 10.5 C29 19.5 16 28 16 28 Z" fill="url(#hg)"/>
    </svg>
  `;

  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

// Hati melayang normal di background
function startAmbientHearts() {
  if (heartInterval) clearInterval(heartInterval);
  heartInterval = setInterval(() => spawnHeart(false), 950);
}

// Ledakan banyak hati saat 100%
function triggerHeartCelebration() {
  for (let i = 0; i < 36; i++) {
    setTimeout(() => spawnHeart(true), i * 110);
  }
}

// Pindah antar stage (1 sampai 5)
function goToStage(stageNum, percent) {
  document.querySelectorAll('.stage').forEach((el) => {
    el.classList.add('hidden');
    el.classList.remove('active');
  });

  const targetStage = document.getElementById(`stage-${stageNum}`);
  if (targetStage) {
    targetStage.classList.remove('hidden');
    targetStage.classList.add('active');
  }

  progressText.textContent = `${percent}%`;
  progressFill.style.width = `${percent}%`;

  if (Number(percent) === 100) {
    triggerHeartCelebration();
  }
}

// Tombol "Buka Surat 💌" (tidak lagi memaksa lagu menyala sendiri)
document.getElementById('btn-open').addEventListener('click', () => {
  // Putar musik jika file musik.mp3 tersedia
  step0.classList.add('hidden');
  mainFlow.classList.remove('hidden');
  goToStage(1, 0);
});

// Klik manual pada amplop
document.getElementById('envelope-btn').addEventListener('click', () => {
  goToStage(2, 25);
});

// Tombol lanjut (25% -> 50% -> 75% -> 100%)
document.querySelectorAll('[data-next]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextStage = btn.getAttribute('data-next');
    const nextPercent = btn.getAttribute('data-percent');
    goToStage(nextStage, nextPercent);
  });
});

// Tombol "Peluk Virtual 🫂"
document.getElementById('btn-hug').addEventListener('click', () => {
  hugModal.classList.remove('hidden');
});

// Tombol "Tutup" modal
document.getElementById('btn-close-modal').addEventListener('click', () => {
  hugModal.classList.add('hidden');
});

// Tombol "Ulangi 💗"
document.getElementById('btn-restart').addEventListener('click', () => {
  if (bgMusic) {
  bgMusic.currentTime = 0;
  bgMusic.play().catch(() => {});
  }

  mainFlow.classList.add('hidden');
  step0.classList.remove('hidden');
  progressText.textContent = '0%';
  progressFill.style.width = '0%';
});

const btnMusic = document.getElementById('btn-music');
let userInteracted = false;

function updateMusicButton(isPlaying) {
  if (btnMusic) {
    btnMusic.textContent = isPlaying ? '🎵' : '🔇';
  }
}

// Putar musik langsung saat halaman dibuka
function playMusic() {
  if (!bgMusic) return;

  bgMusic.play().then(() => {
    userInteracted = true;
    updateMusicButton(true);
  }).catch(() => {
    updateMusicButton(false);
  });
}

// Nyalakan musik saat area kartu pembuka diklik (kecuali tombol musik & tombol Buka Surat)
step0.addEventListener('click', (e) => {
  if (userInteracted || e.target.closest('#btn-open') || e.target.closest('#btn-music')) {
    return;
  }

  userInteracted = true;
  bgMusic.play().then(() => {
    updateMusicButton(true);
  }).catch(() => {});
});

// Kontrol manual lewat ikon musik di pojok kanan atas
if (btnMusic) {
  btnMusic.addEventListener('click', (e) => {
    e.stopPropagation();
    userInteracted = true;
    if (bgMusic.paused) {
      bgMusic.play().then(() => updateMusicButton(true)).catch(() => {});
    } else {
      bgMusic.pause();
      updateMusicButton(false);
    }
  });
}

// Jalankan langsung tanpa menunggu DOMContentLoaded
playMusic();

// Tombol "Balas Pesan 💬" menuju WhatsApp
document.getElementById('btn-wa').addEventListener('click', () => {
  const nomorWhatsApp = '6282328869021';
  const urlWhatsApp = `https://wa.me/${nomorWhatsApp}`;

  window.open(urlWhatsApp, '_blank');
});

// Mulai animasi hati latar belakang
startAmbientHearts();