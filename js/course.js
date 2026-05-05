// course.js — MusicaLee: datos del curso y motor de progreso/audio
// =====================================================================

const COURSE_DATA = {
  title: 'MusicaLee',
  subtitle: 'Aprende a leer música',
  version: '1.0.0',

  levels: [
    {
      id: 'nivel-0',
      title: 'El Mundo del Sonido',
      subtitle: 'Descubre qué es la música',
      emoji: '🎵',
      color: '#8B5CF6',
      gradient: 'linear-gradient(135deg, #8B5CF6 0%, #C084FC 100%)',
      available: true,
      description: 'Antes de leer música, aprende de qué está hecha: sonidos, silencios y ritmos que nos rodean cada día.',
      url: 'nivel-0/index.html',
      lessons: [
        { id: 'n0-l1', title: '¿Qué es el sonido?',            url: 'nivel-0/leccion-1.html', duration: '10 min' },
        { id: 'n0-l2', title: 'Sonido y silencio',              url: 'nivel-0/leccion-2.html', duration: '12 min' },
        { id: 'n0-l3', title: 'El ritmo está en todas partes',  url: 'nivel-0/leccion-3.html', duration: '10 min' },
        { id: 'n0-l4', title: '¿Listo para leer música?',       url: 'nivel-0/leccion-4.html', duration: '8 min', isTest: true }
      ]
    },
    {
      id: 'nivel-1',
      title: 'El Pentagrama y las Notas',
      subtitle: 'Tu primera partitura',
      emoji: '🎼',
      color: '#3B82F6',
      gradient: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
      available: true,
      description: 'Aprende a leer el pentagrama, la clave de Sol y las siete notas musicales.',
      url: 'nivel-1/index.html',
      lessons: [
        { id: 'n1-l1', title: 'Las cinco líneas',               url: 'nivel-1/leccion-1.html', duration: '10 min' },
        { id: 'n1-l2', title: 'La Clave de Sol',                url: 'nivel-1/leccion-2.html', duration: '10 min' },
        { id: 'n1-l3', title: 'Do, Re, Mi…',                    url: 'nivel-1/leccion-3.html', duration: '15 min' },
        { id: 'n1-l4', title: 'La, Si, Do',                     url: 'nivel-1/leccion-4.html', duration: '12 min' },
        { id: 'n1-l5', title: 'Notas bajo el pentagrama',         url: 'nivel-1/leccion-5.html', duration: '10 min' },
        { id: 'n1-l6', title: '¡Leo mi primera melodía!',        url: 'nivel-1/leccion-6.html', duration: '15 min' }
      ]
    },
    {
      id: 'nivel-2',
      title: 'El Ritmo',
      subtitle: 'Lee el tiempo de la música',
      emoji: '🥁',
      color: '#10B981',
      gradient: 'linear-gradient(135deg, #10B981 0%, #6EE7B7 100%)',
      available: false,
      description: 'Redondas, blancas, negras y corcheas: aprende cuánto dura cada nota.',
      url: '#',
      lessons: [
        { id: 'n2-l1', title: 'La redonda',          url: '#', duration: '10 min' },
        { id: 'n2-l2', title: 'Blanca y negra',       url: '#', duration: '12 min' },
        { id: 'n2-l3', title: 'El compás de 4/4',     url: '#', duration: '12 min' },
        { id: 'n2-l4', title: 'La corchea',           url: '#', duration: '10 min' },
        { id: 'n2-l5', title: 'Los silencios',        url: '#', duration: '10 min' },
        { id: 'n2-l6', title: 'Compás de 3/4',        url: '#', duration: '12 min' }
      ]
    },
    {
      id: 'nivel-3',
      title: 'Melodías Reales',
      subtitle: 'Lee piezas de verdad',
      emoji: '🎶',
      color: '#F59E0B',
      gradient: 'linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)',
      available: false,
      description: 'Aplica todo lo aprendido leyendo canciones reales, desde el Cumpleaños hasta Bach.',
      url: '#',
      lessons: [
        { id: 'n3-l1', title: 'Melodías paso a paso',       url: '#', duration: '15 min' },
        { id: 'n3-l2', title: 'Canción popular',            url: '#', duration: '15 min' },
        { id: 'n3-l3', title: 'Música clásica sencilla',    url: '#', duration: '15 min' },
        { id: 'n3-l4', title: 'Punto y ligadura',           url: '#', duration: '12 min' },
        { id: 'n3-l5', title: 'Reto: lee sin audio',        url: '#', duration: '20 min' }
      ]
    },
    {
      id: 'nivel-4',
      title: 'Más Allá del Do Mayor',
      subtitle: 'Sube al siguiente nivel',
      emoji: '🎸',
      color: '#EF4444',
      gradient: 'linear-gradient(135deg, #EF4444 0%, #FCA5A5 100%)',
      available: false,
      description: 'Sostenidos, bemoles, la clave de Fa y dinámica musical para músicos que van en serio.',
      url: '#',
      lessons: [
        { id: 'n4-l1', title: 'Sostenidos y bemoles',   url: '#', duration: '15 min' },
        { id: 'n4-l2', title: 'La armadura',             url: '#', duration: '15 min' },
        { id: 'n4-l3', title: 'La Clave de Fa',          url: '#', duration: '15 min' },
        { id: 'n4-l4', title: 'Dinámica y expresión',   url: '#', duration: '12 min' },
        { id: 'n4-l5', title: 'Proyecto final',          url: '#', duration: '30 min' }
      ]
    },
    {
      id: 'especificos',
      title: 'Cursos Específicos',
      subtitle: 'Para tu instrumento',
      emoji: '🎹',
      color: '#06D6A0',
      gradient: 'linear-gradient(135deg, #06B6D4 0%, #06D6A0 100%)',
      available: false,
      isSpecial: true,
      description: 'Cursos adaptados para piano, guitarra, flauta y más. Aplica tu lectura musical a tu instrumento favorito.',
      url: '#',
      lessons: [
        { id: 'xe-piano',    title: 'Piano: dos manos, dos claves',          url: '#', duration: '∞' },
        { id: 'xe-guitarra', title: 'Guitarra: tablatura y pentagrama',      url: '#', duration: '∞' },
        { id: 'xe-flauta',   title: 'Flauta: articulación y digitación',     url: '#', duration: '∞' }
      ]
    }
  ]
};

// =====================================================================
// PROGRESS MANAGER
// =====================================================================
const Progress = {
  KEY: 'musicalee_v1_progress',

  getAll() {
    try { return JSON.parse(localStorage.getItem(this.KEY) || '{}'); }
    catch { return {}; }
  },

  get(lessonId) {
    return this.getAll()[lessonId] || { completed: false, stars: 0 };
  },

  save(lessonId, stars) {
    const data = this.getAll();
    const prev  = data[lessonId] || { stars: 0 };
    data[lessonId] = {
      completed: true,
      stars: Math.max(prev.stars, stars),
      timestamp: Date.now()
    };
    localStorage.setItem(this.KEY, JSON.stringify(data));
    return data[lessonId];
  },

  getLevelProgress(levelId) {
    const level = COURSE_DATA.levels.find(l => l.id === levelId);
    if (!level) return { completed: 0, total: 0, percent: 0 };
    const all  = this.getAll();
    const done = level.lessons.filter(l => all[l.id]?.completed).length;
    return { completed: done, total: level.lessons.length,
             percent: Math.round((done / level.lessons.length) * 100) };
  },

  isLevelComplete(levelId) {
    const p = this.getLevelProgress(levelId);
    return p.total > 0 && p.completed === p.total;
  },

  getTotalStars() {
    return Object.values(this.getAll()).reduce((s, l) => s + (l.stars || 0), 0);
  },

  // Unlock next level when current is complete
  isLevelUnlocked(levelId) {
    const levels = COURSE_DATA.levels;
    const idx    = levels.findIndex(l => l.id === levelId);
    if (idx === 0) return true;                              // nivel-0 siempre abierto
    return this.isLevelComplete(levels[idx - 1].id);
  }
};

// =====================================================================
// AUDIO ENGINE  (Web Audio API — sin archivos externos)
// =====================================================================
const AudioEngine = {
  _ctx: null,

  ctx() {
    if (!this._ctx)
      this._ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (this._ctx.state === 'suspended') this._ctx.resume();
    return this._ctx;
  },

  // Tono puro
  tone(freq = 440, dur = 0.5, type = 'sine', vol = 0.45) {
    const ctx  = this.ctx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start(); osc.stop(ctx.currentTime + dur + 0.05);
  },

  // Clic de metrónomo
  click(vol = 1.0) {
    const ctx  = this.ctx();
    const len  = Math.floor(ctx.sampleRate * 0.04);
    const buf  = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++)
      data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src  = ctx.createBufferSource();
    const gain = ctx.createGain();
    src.buffer = buf; src.connect(gain); gain.connect(ctx.destination);
    gain.gain.value = vol;
    src.start();
  },

  // Fanfarria de éxito
  success() {
    [523, 659, 784, 1047].forEach((f, i) =>
      setTimeout(() => this.tone(f, 0.25, 'sine', 0.4), i * 110));
  },

  // Sonido de error
  error() { this.tone(180, 0.35, 'sawtooth', 0.25); },

  // Secuencia de ritmo  [ {freq, dur, delay} ]
  sequence(notes) {
    notes.forEach(n => setTimeout(() =>
      this.tone(n.freq, n.dur, n.type || 'sine', n.vol || 0.4), n.delay));
  }
};

// =====================================================================
// HELPERS UI
// =====================================================================
function starsHTML(count, max = 3) {
  return Array.from({ length: max }, (_, i) =>
    `<span class="star ${i < count ? 'star--on' : ''}">${i < count ? '⭐' : '☆'}</span>`
  ).join('');
}

function progressBar(percent, color = 'var(--primary)') {
  return `<div class="progress-track">
    <div class="progress-fill" style="width:${percent}%;background:${color}"></div>
  </div>`;
}
