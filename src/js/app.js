/* =========================================================================
   LoomEng · app.js
   JavaScript Vanilla (ES6+) sin dependencias externas.
   Motor de navegación, ejercicios, TTS, progreso y persistencia local.
   ========================================================================= */

(() => {
  'use strict';

  /* -----------------------------------------------------------------------
     1. Constantes y datos base
     ----------------------------------------------------------------------- */
  const STORAGE_KEY = 'loomeng.v1';
  const LEGACY_STORAGE_KEY = 'linguaflow.v1';
  const APP_VERSION = 1;

  const STEP_DEFS = [
    { id: 'rule', number: 1, label: 'Regla y ejemplos', short: 'Regla' },
    { id: 'vocab', number: 2, label: 'Vocabulario clave', short: 'Vocabulario' },
    { id: 'listening', number: 3, label: 'Escucha y voz', short: 'Escucha' },
    { id: 'practice', number: 4, label: 'Práctica guiada', short: 'Práctica' },
    { id: 'writing', number: 5, label: 'Escritura corta', short: 'Escritura' }
  ];

  const TYPE_LABELS = {
    choice: 'Opción múltiple',
    fill: 'Completar',
    build: 'Construir oración'
  };

  const CURRICULUM = window.CURRICULUM;

  if (!CURRICULUM || !Array.isArray(CURRICULUM.levels)) {
    document.getElementById('main-content').innerHTML =
      '<div class="empty-state"><span class="empty-state-icon">⚠️</span>' +
      '<h1>No se encontró el currículo</h1>' +
      '<p>Revisa que se hayan cargado los módulos de <strong>src/data/levels/</strong> y <strong>src/data/curriculum.js</strong>.</p></div>';
    return;
  }

  const TENSES = (window.LF_TENSES && Array.isArray(window.LF_TENSES.tenses)) ? window.LF_TENSES.tenses : [];
  const VERBS = Array.isArray(window.LF_VERBS) ? window.LF_VERBS : [];
  const RESOURCES = (window.LF_RESOURCES && Array.isArray(window.LF_RESOURCES.groups))
    ? window.LF_RESOURCES
    : { meta: {}, groups: [], sources: [] };
  const SONGS = (window.LF_SONGS && Array.isArray(window.LF_SONGS.catalog))
    ? window.LF_SONGS
    : {
        meta: {}, intro: {}, criteria: [], families: [], catalog: [], traps: [],
        corpus: { findings: [], genres: [] }, method: { steps: [] }, tools: { rows: [] }
      };
  const SONG_TOTAL = SONGS.catalog.reduce((sum, row) => sum + ((row.songs || []).length), 0);
  const songIndex = new Map(SONGS.catalog.map((row) => [row.id, row]));
  const verbIndex = new Map(VERBS.map((verb) => [verb.id, verb]));

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const allLessons = [];
  const lessonIndex = new Map();
  const levelIndex = new Map();
  const moduleIndex = new Map();

  CURRICULUM.levels.forEach((level) => {
    levelIndex.set(level.id, level);
    (level.modules || []).forEach((module) => {
      moduleIndex.set(module.id, { module, level });
      (module.lessons || []).forEach((lesson) => {
        lesson._levelId = level.id;
        lesson._levelLabel = level.label;
        lesson._moduleId = module.id;
        lesson._moduleTitle = module.title;
        lesson._moduleIcon = module.icon;
        lesson._order = allLessons.length;
        allLessons.push(lesson);
        lessonIndex.set(lesson.id, lesson);
      });
    });
  });

  const escapeMap = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => escapeMap[char]);
  const escAttr = (value) => esc(value).replace(/`/g, '&#96;');

  /* -----------------------------------------------------------------------
     2. Estado persistente
     ----------------------------------------------------------------------- */
  function defaultState() {
    return {
      version: APP_VERSION,
      theme: 'dark',
      focus: false,
      voiceURI: '',
      rate: 1,
      progress: {},
      writings: {},
      savedVocab: [],
      learnedVerbs: [],
      streak: { count: 0, lastDate: null, days: [] },
      lastLessonId: null,
      lastStep: 'rule'
    };
  }

  function cleanVocabItem(item) {
    if (!item || typeof item !== 'object' || !item.en) return null;
    return {
      id: String(item.id || `${item.lessonId || 'custom'}::${item.en}`),
      lessonId: String(item.lessonId || ''),
      en: String(item.en),
      ipa: String(item.ipa || ''),
      say: String(item.say || ''),
      es: String(item.es || ''),
      example: String(item.example || ''),
      exampleEs: String(item.exampleEs || ''),
      savedAt: Number(item.savedAt) || Date.now()
    };
  }

  function sanitizeState(raw) {
    if (raw && typeof raw === 'object' && raw.state && typeof raw.state === 'object') {
      raw = raw.state;
    }
    if (raw && typeof raw === 'object' && raw.data && typeof raw.data === 'object' && raw.data.progress) {
      raw = raw.data;
    }

    const base = defaultState();
    if (!raw || typeof raw !== 'object') return base;

    base.version = APP_VERSION;
    base.theme = raw.theme === 'light' ? 'light' : 'dark';
    base.focus = raw.focus === true;
    base.voiceURI = typeof raw.voiceURI === 'string' ? raw.voiceURI : '';
    base.rate = Number(raw.rate) === 0.75 ? 0.75 : 1;

    if (raw.progress && typeof raw.progress === 'object') {
      Object.entries(raw.progress).forEach(([lessonId, value]) => {
        if (!lessonIndex.has(lessonId) || !value || typeof value !== 'object') return;
        const steps = {};
        STEP_DEFS.forEach((step) => {
          if (value.steps && value.steps[step.id] === true) steps[step.id] = true;
        });
        const completed = STEP_DEFS.every((step) => steps[step.id]);
        base.progress[lessonId] = {
          steps,
          completed,
          updatedAt: Number(value.updatedAt) || 0,
          completedAt: Number(value.completedAt) || (completed ? Date.now() : null)
        };
      });
    }

    if (raw.writings && typeof raw.writings === 'object') {
      Object.entries(raw.writings).forEach(([lessonId, value]) => {
        if (!lessonIndex.has(lessonId) || !value || typeof value !== 'object') return;
        base.writings[lessonId] = {
          text: String(value.text || '').slice(0, 8000),
          checks: Array.isArray(value.checks) ? value.checks.map(Boolean).slice(0, 12) : [],
          savedAt: Number(value.savedAt) || null,
          updatedAt: Number(value.updatedAt) || null
        };
      });
    }

    if (Array.isArray(raw.savedVocab)) {
      base.savedVocab = raw.savedVocab
        .map(cleanVocabItem)
        .filter(Boolean)
        .slice(0, 1200);
    }

    if (Array.isArray(raw.learnedVerbs)) {
      base.learnedVerbs = Array.from(new Set(
        raw.learnedVerbs.filter((id) => typeof id === 'string' && verbIndex.has(id))
      )).slice(0, VERBS.length);
    }

    if (raw.streak && typeof raw.streak === 'object') {
      base.streak = {
        count: Math.max(0, Math.min(9999, Number(raw.streak.count) || 0)),
        lastDate: typeof raw.streak.lastDate === 'string' ? raw.streak.lastDate : null,
        days: Array.isArray(raw.streak.days)
          ? raw.streak.days.filter((day) => typeof day === 'string').slice(-90)
          : []
      };
    }

    base.lastLessonId = lessonIndex.has(raw.lastLessonId) ? raw.lastLessonId : null;
    base.lastStep = STEP_DEFS.some((step) => step.id === raw.lastStep) ? raw.lastStep : 'rule';
    return base;
  }

  function loadState() {
    try {
      const savedText = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      const raw = JSON.parse(savedText || 'null');
      const loaded = raw ? sanitizeState(raw) : defaultState();
      // Migración transparente: conserva el progreso de la versión anterior del sitio.
      if (!localStorage.getItem(STORAGE_KEY) && savedText) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
        } catch (migrationError) {
          /* Si no se puede migrar, el estado cargado sigue funcionando en memoria. */
        }
      }
      return loaded;
    } catch (error) {
      return defaultState();
    }
  }

  let state = loadState();
  let storageWarningShown = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      if (!storageWarningShown) {
        storageWarningShown = true;
        showToast('El navegador no permite guardar. Tu progreso no se conservará al cerrar.');
      }
    }
  }

  /* -----------------------------------------------------------------------
     3. Progreso y rachas
     ----------------------------------------------------------------------- */
  function ensureProgress(lessonId) {
    if (!state.progress[lessonId]) {
      state.progress[lessonId] = {
        steps: {},
        completed: false,
        updatedAt: 0,
        completedAt: null
      };
    }
    return state.progress[lessonId];
  }

  function isStepDone(lessonId, stepId) {
    const progress = state.progress[lessonId];
    return Boolean(progress && progress.steps && progress.steps[stepId]);
  }

  function isLessonComplete(lessonId) {
    const progress = state.progress[lessonId];
    if (!progress) return false;
    return STEP_DEFS.every((step) => progress.steps && progress.steps[step.id] === true);
  }

  function completedStepCount(lessonId) {
    const progress = state.progress[lessonId];
    if (!progress || !progress.steps) return 0;
    return STEP_DEFS.filter((step) => progress.steps[step.id] === true).length;
  }

  function getLevelStats(level) {
    let totalLessons = 0;
    let completedLessons = 0;
    let totalSteps = 0;
    let completedSteps = 0;

    (level.modules || []).forEach((module) => {
      (module.lessons || []).forEach((lesson) => {
        totalLessons += 1;
        totalSteps += STEP_DEFS.length;
        const count = completedStepCount(lesson.id);
        completedSteps += count;
        if (count === STEP_DEFS.length) completedLessons += 1;
      });
    });

    return {
      totalLessons,
      completedLessons,
      totalSteps,
      completedSteps,
      percent: totalSteps ? Math.round((completedSteps / totalSteps) * 100) : 0
    };
  }

  function getModuleStats(module) {
    const lessons = module.lessons || [];
    const totalSteps = lessons.length * STEP_DEFS.length;
    const completedSteps = lessons.reduce((sum, lesson) => sum + completedStepCount(lesson.id), 0);
    const completedLessons = lessons.filter((lesson) => isLessonComplete(lesson.id)).length;
    return {
      totalLessons: lessons.length,
      completedLessons,
      totalSteps,
      completedSteps,
      percent: totalSteps ? Math.round((completedSteps / totalSteps) * 100) : 0
    };
  }

  function getOverallStats() {
    let totalLessons = 0;
    let completedLessons = 0;
    let totalSteps = 0;
    let completedSteps = 0;

    CURRICULUM.levels.forEach((level) => {
      const stats = getLevelStats(level);
      totalLessons += stats.totalLessons;
      completedLessons += stats.completedLessons;
      totalSteps += stats.totalSteps;
      completedSteps += stats.completedSteps;
    });

    return {
      totalLessons,
      completedLessons,
      totalSteps,
      completedSteps,
      percent: totalSteps ? Math.round((completedSteps / totalSteps) * 100) : 0
    };
  }

  function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function todayKey() {
    return dateKey(new Date());
  }

  function yesterdayKey() {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return dateKey(date);
  }

  function touchStreak() {
    const today = todayKey();
    if (state.streak.lastDate === today) return;

    if (state.streak.lastDate === yesterdayKey()) {
      state.streak.count = Math.max(1, state.streak.count + 1);
    } else {
      state.streak.count = 1;
    }

    state.streak.lastDate = today;
    state.streak.days = Array.from(new Set([...(state.streak.days || []), today])).slice(-90);
  }

  function getContinueTarget() {
    const lastLesson = state.lastLessonId ? lessonIndex.get(state.lastLessonId) : null;

    if (lastLesson) {
      const pending = STEP_DEFS.find((step) => !isStepDone(lastLesson.id, step.id));
      if (pending) return { lesson: lastLesson, step: pending.id, review: false };
    }

    const startIndex = lastLesson ? allLessons.indexOf(lastLesson) + 1 : 0;
    const ordered = [...allLessons.slice(startIndex), ...allLessons.slice(0, startIndex)];
    const nextIncomplete = ordered.find((lesson) => !isLessonComplete(lesson.id));

    if (nextIncomplete) {
      const pending = STEP_DEFS.find((step) => !isStepDone(nextIncomplete.id, step.id));
      return { lesson: nextIncomplete, step: pending ? pending.id : 'rule', review: false };
    }

    return {
      lesson: lastLesson || allLessons[0],
      step: 'rule',
      review: true
    };
  }

  function findNextLesson(lessonId) {
    const index = allLessons.findIndex((lesson) => lesson.id === lessonId);
    if (index === -1) return null;
    return allLessons[index + 1] || null;
  }

  function formatToday() {
    const text = new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    }).format(new Date());
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function formatShortDate(timestamp) {
    if (!timestamp) return '';
    try {
      return new Intl.DateTimeFormat('es-ES', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(new Date(timestamp));
    } catch (error) {
      return '';
    }
  }

  /* -----------------------------------------------------------------------
     4. Rutas
     ----------------------------------------------------------------------- */
  function getRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('/').filter(Boolean).map((part) => {
      try {
        return decodeURIComponent(part);
      } catch (error) {
        return part;
      }
    });

    if (!parts.length || parts[0] === 'home') return { view: 'home' };

    if (parts[0] === 'level' && parts[1]) {
      return { view: 'level', levelId: parts[1] };
    }

    if (parts[0] === 'lesson' && parts[1]) {
      const step = STEP_DEFS.some((item) => item.id === parts[2]) ? parts[2] : 'rule';
      return { view: 'lesson', lessonId: parts[1], step };
    }

    if (parts[0] === 'flashcards') return { view: 'flashcards' };
    if (parts[0] === 'progress') return { view: 'progress' };
    if (parts[0] === 'tenses') return { view: 'tenses' };
    if (parts[0] === 'verbs') return { view: 'verbs' };
    if (parts[0] === 'songs') return { view: 'songs' };
    if (parts[0] === 'resources') return { view: 'resources' };

    return { view: 'home' };
  }

  function getCurrentLesson() {
    const route = getRoute();
    return route.view === 'lesson' ? lessonIndex.get(route.lessonId) || null : null;
  }

  function navigate(hash) {
    if (location.hash === hash) {
      renderCurrentRoute();
      return;
    }
    location.hash = hash;
  }

  /* -----------------------------------------------------------------------
     5. Tema, enfoque y barra lateral
     ----------------------------------------------------------------------- */
  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
    const themeIcon = document.getElementById('themeIcon');
    const themeToggle = document.getElementById('themeToggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    if (themeIcon) themeIcon.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        state.theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
      );
    }
    if (metaTheme) metaTheme.setAttribute('content', state.theme === 'dark' ? '#0B1120' : '#FFFFFF');
  }

  function applyFocus() {
    document.documentElement.dataset.focus = state.focus ? 'true' : 'false';
    const focusToggle = document.getElementById('focusToggle');
    if (focusToggle) {
      focusToggle.setAttribute('aria-pressed', state.focus ? 'true' : 'false');
      focusToggle.title = state.focus
        ? 'Salir del modo Enfoque'
        : 'Modo Enfoque: oculta la barra lateral';
    }
  }

  function isSidebarOpen() {
    const sidebar = document.getElementById('sidebar');
    return Boolean(sidebar && sidebar.classList.contains('is-open'));
  }

  function openSidebar() {
    if (state.focus) {
      state.focus = false;
      applyFocus();
      saveState();
    }
    const sidebar = document.getElementById('sidebar');
    const scrim = document.getElementById('sidebarScrim');
    const menuToggle = document.getElementById('menuToggle');
    if (!sidebar) return;
    sidebar.classList.add('is-open');
    if (scrim) scrim.hidden = false;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    const firstLink = $('a, button', sidebar);
    if (firstLink) firstLink.focus({ preventScroll: true });
  }

  function closeSidebar(restoreFocus = false) {
    const sidebar = document.getElementById('sidebar');
    const scrim = document.getElementById('sidebarScrim');
    const menuToggle = document.getElementById('menuToggle');
    if (!sidebar) return;
    sidebar.classList.remove('is-open');
    if (scrim) scrim.hidden = true;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus && menuToggle) menuToggle.focus({ preventScroll: true });
  }

  function renderSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    const route = getRoute();
    const overall = getOverallStats();

    const levelLinks = CURRICULUM.levels.map((level) => {
      const stats = getLevelStats(level);
      const active = route.view === 'level' && route.levelId === level.id;
      return `
        <a class="level-link ${active ? 'is-active' : ''}" href="#/level/${encodeURIComponent(level.id)}"
           ${active ? 'aria-current="page"' : ''}>
          <span class="level-badge tone-${escAttr(level.tone || 'blue')}">${esc(level.id)}</span>
          <span class="level-link-copy">
            <strong>${esc(level.label)}</strong>
            <small>${stats.completedLessons}/${stats.totalLessons} lecciones</small>
          </span>
          <span class="mini-progress" aria-hidden="true"><span style="--value:${stats.percent}%"></span></span>
        </a>`;
    }).join('');

    const activeHome = route.view === 'home';
    const activeCards = route.view === 'flashcards';
    const activeProgress = route.view === 'progress';
    const activeTenses = route.view === 'tenses';
    const activeVerbs = route.view === 'verbs';
    const activeSongs = route.view === 'songs';
    const activeResources = route.view === 'resources';

    sidebar.innerHTML = `
      <div class="sidebar-inner">
        <nav class="side-nav" aria-label="Secciones principales">
          <a class="side-link ${activeHome ? 'is-active' : ''}" href="#/home" ${activeHome ? 'aria-current="page"' : ''}>
            <span class="side-link-icon" aria-hidden="true">⌂</span>
            <span>Inicio</span>
          </a>
          <a class="side-link ${activeTenses ? 'is-active' : ''}" href="#/tenses" ${activeTenses ? 'aria-current="page"' : ''}>
            <span class="side-link-icon" aria-hidden="true">◷</span>
            <span>Tiempos gramaticales</span>
            <span class="side-count">${TENSES.length}</span>
          </a>
          <a class="side-link ${activeVerbs ? 'is-active' : ''}" href="#/verbs" ${activeVerbs ? 'aria-current="page"' : ''}>
            <span class="side-link-icon" aria-hidden="true">Aa</span>
            <span>Lista de verbos</span>
            <span class="side-count">${state.learnedVerbs.length}/${VERBS.length}</span>
          </a>
          <a class="side-link ${activeSongs ? 'is-active' : ''}" href="#/songs" ${activeSongs ? 'aria-current="page"' : ''}>
            <span class="side-link-icon" aria-hidden="true">♪</span>
            <span>Canciones</span>
            <span class="side-count">${SONGS.catalog.length}</span>
          </a>
          <a class="side-link ${activeResources ? 'is-active' : ''}" href="#/resources" ${activeResources ? 'aria-current="page"' : ''}>
            <span class="side-link-icon" aria-hidden="true">↗</span>
            <span>Recursos gratuitos</span>
          </a>
          <a class="side-link ${activeCards ? 'is-active' : ''}" href="#/flashcards" ${activeCards ? 'aria-current="page"' : ''}>
            <span class="side-link-icon" aria-hidden="true">▣</span>
            <span>Tarjetas de repaso</span>
            <span class="side-count">${state.savedVocab.length}</span>
          </a>
          <a class="side-link ${activeProgress ? 'is-active' : ''}" href="#/progress" ${activeProgress ? 'aria-current="page"' : ''}>
            <span class="side-link-icon" aria-hidden="true">▥</span>
            <span>Mi progreso</span>
          </a>
        </nav>

        <div class="side-divider" aria-hidden="true"></div>

        <div>
          <p class="side-label">Tu ruta MCER</p>
          <div class="level-links">${levelLinks}</div>
        </div>

        <div class="side-divider" aria-hidden="true"></div>

        <div class="side-card streak-card">
          <span class="streak-icon" aria-hidden="true">🔥</span>
          <span class="streak-copy">
            <strong>${state.streak.count} ${state.streak.count === 1 ? 'día' : 'días'} de racha</strong>
            <small>${state.streak.count ? 'Vuelve mañana para mantenerla' : 'Completa un paso hoy'}</small>
          </span>
        </div>

        <div class="side-card">
          <p class="side-tip"><strong>Progreso general</strong>${overall.completedSteps} de ${overall.totalSteps} micro-pasos completados.</p>
          <div class="progress-track" aria-hidden="true"><span style="--value:${overall.percent}%"></span></div>
        </div>

        <p class="side-tip"><strong>Atajo</strong>Pulsa <kbd>/</kbd> para buscar una lección, una canción o una palabra.</p>
      </div>`;
  }

  /* -----------------------------------------------------------------------
     6. Avisos accesibles
     ----------------------------------------------------------------------- */
  let toastTimer = null;

  function showToast(message, duration = 2800) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), duration);
  }

  function announce(message) {
    const live = document.getElementById('liveRegion');
    if (!live) return;
    live.textContent = '';
    setTimeout(() => {
      live.textContent = message;
    }, 30);
  }

  /* -----------------------------------------------------------------------
     7. Utilidades de contenido
     ----------------------------------------------------------------------- */
  function normalizeAnswer(value) {
    return String(value ?? '')
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ')
      .replace(/[.!?;:]+$/g, '')
      .trim();
  }

  function countWords(value) {
    const clean = String(value || '').trim();
    return clean ? clean.split(/\s+/).filter(Boolean).length : 0;
  }

  function formatPrompt(prompt) {
    return esc(prompt).replace(/___/g, '<span class="blank" aria-hidden="true">…</span>');
  }

  function foldText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function levelTone(level) {
    return ['blue', 'purple', 'amber'].includes(level.tone) ? level.tone : 'blue';
  }

  function nextStepDef(stepId) {
    const index = STEP_DEFS.findIndex((step) => step.id === stepId);
    return STEP_DEFS[index + 1] || null;
  }

  function previousStepDef(stepId) {
    const index = STEP_DEFS.findIndex((step) => step.id === stepId);
    return STEP_DEFS[index - 1] || null;
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }

  /* -----------------------------------------------------------------------
     8. Render principal
     ----------------------------------------------------------------------- */
  function renderCurrentRoute(options = {}) {
    const preserveScroll = options.preserveScroll === true;
    const scrollY = window.scrollY;
    const route = getRoute();
    const main = document.getElementById('main-content');
    if (!main) return;

    closeSearchResults();
    cleanupShadowAudio();

    if (route.view === 'home') {
      main.innerHTML = renderHome();
      document.title = 'LoomEng · Inglés A1–C1';
    } else if (route.view === 'level') {
      const level = levelIndex.get(route.levelId);
      if (level) {
        main.innerHTML = renderLevel(level);
        document.title = `${level.id} ${level.label} · LoomEng`;
      } else {
        main.innerHTML = renderNotFound();
        document.title = 'Nivel no encontrado · LoomEng';
      }
    } else if (route.view === 'lesson') {
      const lesson = lessonIndex.get(route.lessonId);
      if (lesson) {
        state.lastLessonId = lesson.id;
        state.lastStep = route.step;
        saveState();
        main.innerHTML = renderLesson(lesson, route.step);
        document.title = `${lesson.title} · ${lesson._levelId} · LoomEng`;
      } else {
        main.innerHTML = renderNotFound();
        document.title = 'Lección no encontrada · LoomEng';
      }
    } else if (route.view === 'flashcards') {
      main.innerHTML = renderFlashcards();
      document.title = 'Tarjetas de repaso · LoomEng';
    } else if (route.view === 'progress') {
      main.innerHTML = renderProgress();
      document.title = 'Mi progreso · LoomEng';
    } else if (route.view === 'tenses') {
      main.innerHTML = renderTenses();
      document.title = 'Tiempos gramaticales · LoomEng';
    } else if (route.view === 'verbs') {
      main.innerHTML = renderVerbs();
      document.title = 'Verbos esenciales A1–C1 · LoomEng';
    } else if (route.view === 'songs') {
      main.innerHTML = renderSongs();
      document.title = 'Canciones para aprender inglés · LoomEng';
    } else if (route.view === 'resources') {
      main.innerHTML = renderResources();
      document.title = 'Recursos gratuitos · LoomEng';
    }

    renderSidebar();
    updateAudioControls();
    if (preserveScroll) {
      window.scrollTo({ top: scrollY, left: 0, behavior: 'auto' });
    } else {
      scrollToTop();
    }
  }

  function renderNotFound() {
    return `
      <section class="page">
        <div class="empty-state">
          <span class="empty-state-icon">🧭</span>
          <h1>No encontramos esta página</h1>
          <p>Puede que el enlace esté incompleto. Vuelve al inicio y elige una lección de tu ruta.</p>
          <a class="btn btn-primary" href="#/home">Volver al inicio</a>
        </div>
      </section>`;
  }

  /* -----------------------------------------------------------------------
     9. Inicio
     ----------------------------------------------------------------------- */
  function getWordOfDay() {
    const pool = [];
    allLessons.forEach((lesson) => {
      if (!['A1', 'A2'].includes(lesson._levelId)) return;
      (lesson.vocab || []).forEach((vocab, index) => {
        pool.push({ ...vocab, lessonId: lesson.id, vocabIndex: index, levelId: lesson._levelId });
      });
    });
    if (!pool.length) return null;
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const day = Math.floor((now - start) / 86400000);
    return pool[day % pool.length];
  }

  function renderHome() {
    const overall = getOverallStats();
    const target = getContinueTarget();
    const targetLesson = target.lesson;
    const targetProgress = targetLesson ? completedStepCount(targetLesson.id) : 0;
    const targetPercent = targetLesson ? Math.round((targetProgress / STEP_DEFS.length) * 100) : 0;
    const word = getWordOfDay();
    const isSaved = word ? state.savedVocab.some((item) => item.id === `${word.lessonId}::${word.vocabIndex}`) : false;

    const levelCards = CURRICULUM.levels.map((level) => {
      const stats = getLevelStats(level);
      return `
        <article class="level-card tone-${escAttr(levelTone(level))}">
          <div class="level-card-top">
            <span class="level-badge tone-${escAttr(levelTone(level))}">${esc(level.id)}</span>
            <span class="pill">${stats.completedLessons}/${stats.totalLessons}</span>
          </div>
          <h3>${esc(level.label)}</h3>
          <p>${esc(level.description)}</p>
          <div class="progress-track" aria-hidden="true"><span style="--value:${stats.percent}%"></span></div>
          <div class="level-card-footer">
            <span>${stats.percent}% del nivel</span>
            <a class="level-card-link" href="#/level/${encodeURIComponent(level.id)}">Explorar <span aria-hidden="true">→</span></a>
          </div>
        </article>`;
    }).join('');

    const targetHref = targetLesson
      ? `#/lesson/${encodeURIComponent(targetLesson.id)}/${target.step}`
      : '#/level/A1';

    return `
      <section class="page home-page">
        <header class="page-head">
          <div>
            <p class="eyebrow">${esc(formatToday())}</p>
            <h1>Tu inglés, paso a paso.</h1>
            <p class="page-sub">Sesiones cortas, un paso a la vez. Sin prisas y sin ruido: tú marcas el ritmo.</p>
          </div>
          <span class="header-chip" title="Racha diaria">🔥 ${state.streak.count} ${state.streak.count === 1 ? 'día' : 'días'}</span>
        </header>

        <section class="hero-card" aria-labelledby="continue-title">
          <div class="hero-content">
            <span class="pill pill-purple">${target.review ? 'Repaso recomendado' : 'Continúa donde lo dejaste'}</span>
            <h2 id="continue-title">${targetLesson ? esc(targetLesson.title) : 'Empieza tu ruta de inglés'}</h2>
            <p>${targetLesson ? esc(targetLesson.subtitle) : 'Elige una lección y avanza en micro-pasos de 10 minutos.'}</p>
            <div class="hero-meta">
              ${targetLesson ? `
                <span><strong>${esc(targetLesson._levelId)}</strong> ${esc(targetLesson._levelLabel)}</span>
                <span aria-hidden="true">·</span>
                <span>${esc(targetLesson._moduleTitle)}</span>
                <span aria-hidden="true">·</span>
                <span>⏱ ${esc(targetLesson.duration || '10 min')}</span>
              ` : ''}
            </div>
            <a class="btn btn-primary" href="${targetHref}">
              ${target.review ? 'Repasar una lección' : 'Continuar lección'} <span aria-hidden="true">→</span>
            </a>
          </div>
          <div class="hero-visual" aria-hidden="true">
            <div class="progress-ring" style="--ring-value:${targetPercent}">
              <div class="progress-ring-inner">
                <strong>${targetPercent}%</strong>
                <span>lección actual</span>
              </div>
            </div>
          </div>
        </section>

        <div class="stat-grid focus-hide">
          <article class="stat-card">
            <span class="stat-icon" aria-hidden="true">🔥</span>
            <span class="stat-copy"><strong>${state.streak.count}</strong><span>días de racha</span></span>
          </article>
          <article class="stat-card">
            <span class="stat-icon" aria-hidden="true">✓</span>
            <span class="stat-copy"><strong>${overall.completedLessons}</strong><span>lecciones completas</span></span>
          </article>
          <article class="stat-card">
            <span class="stat-icon" aria-hidden="true">▣</span>
            <span class="stat-copy"><strong>${state.savedVocab.length}</strong><span>palabras guardadas</span></span>
          </article>
          <article class="stat-card">
            <span class="stat-icon" aria-hidden="true">▥</span>
            <span class="stat-copy"><strong>${overall.percent}%</strong><span>de tu ruta total</span></span>
          </article>
        </div>

        <section class="section-block">
          <div class="section-head">
            <div>
              <h2>Tu ruta MCER</h2>
              <p>De A1 a C1, con cuatro módulos por nivel.</p>
            </div>
            <span class="pill">${overall.completedSteps}/${overall.totalSteps} pasos</span>
          </div>
          <div class="level-grid">${levelCards}</div>
        </section>

        <section class="section-block">
          <div class="section-head">
            <div>
              <h2>Biblioteca de apoyo</h2>
              <p>Gramática, canciones, verbos y fuentes gratuitas para ampliar cada tema.</p>
            </div>
          </div>
          <div class="reference-teaser-grid">
            <a class="reference-teaser tone-blue" href="#/tenses">
              <span class="reference-teaser-icon" aria-hidden="true">◷</span>
              <span class="reference-teaser-copy">
                <strong>Tiempos gramaticales</strong>
                <span>${TENSES.length} tiempos por nivel con fórmula, ejemplos y audio.</span>
              </span>
              <span class="reference-teaser-arrow" aria-hidden="true">→</span>
            </a>
            <a class="reference-teaser tone-purple" href="#/verbs">
              <span class="reference-teaser-icon" aria-hidden="true">Aa</span>
              <span class="reference-teaser-copy">
                <strong>Verbos esenciales A1–C1</strong>
                <span>${VERBS.length} verbos con pasado, gerundio, ejemplo y audio para escuchar.</span>
              </span>
              <span class="reference-teaser-arrow" aria-hidden="true">→</span>
            </a>
            <a class="reference-teaser tone-amber" href="#/songs">
              <span class="reference-teaser-icon" aria-hidden="true">♪</span>
              <span class="reference-teaser-copy">
                <strong>Canciones para aprender</strong>
                <span>${SONGS.catalog.length} estructuras y ${SONG_TOTAL} canciones por nivel, con método y trampas.</span>
              </span>
              <span class="reference-teaser-arrow" aria-hidden="true">→</span>
            </a>
            <a class="reference-teaser tone-blue" href="#/resources">
              <span class="reference-teaser-icon" aria-hidden="true">↗</span>
              <span class="reference-teaser-copy">
                <strong>Recursos gratuitos</strong>
                <span>Cursos, gramáticas, listening y canales gratuitos seleccionados.</span>
              </span>
              <span class="reference-teaser-arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <div class="two-col focus-hide">
          <section class="panel" aria-labelledby="routine-title">
            <h3 id="routine-title"><span aria-hidden="true">⏱</span> Rutina de 10 minutos</h3>
            <p>Una sesión corta y predecible. Siempre el mismo orden.</p>
            <ol class="routine-list">
              <li><span class="routine-num">1</span><span><strong>Mira la regla.</strong> Un bloque corto con ejemplos y errores típicos.</span></li>
              <li><span class="routine-num">2</span><span><strong>Escucha y repite.</strong> Usa 0.75x si necesitas más calma.</span></li>
              <li><span class="routine-num">3</span><span><strong>Practica y escribe.</strong> Seis ejercicios y un reto breve.</span></li>
            </ol>
            <a class="btn btn-secondary btn-sm" href="${targetHref}" style="margin-top:14px">Empezar sesión</a>
          </section>

          <section class="panel word-card" aria-labelledby="word-title">
            <div class="section-head" style="margin-bottom:4px">
              <h3 id="word-title"><span aria-hidden="true">✦</span> Palabra del día</h3>
              ${word ? `<span class="pill pill-amber">${esc(word.levelId)}</span>` : ''}
            </div>
            ${word ? `
              <span class="word-en">${esc(word.en)}</span>
              <span class="word-ipa">${esc(word.ipa)} · ${esc(word.say)}</span>
              <p class="word-es">${esc(word.es)}</p>
              <p class="word-example">“${esc(word.example)}”</p>
              <div class="audio-row">
                <button class="audio-btn" type="button" data-action="speak" data-speak="${escAttr(word.en)}" aria-label="Escuchar ${escAttr(word.en)}">▶</button>
                <button class="save-btn ${isSaved ? 'is-saved' : ''}" type="button"
                        data-action="toggle-vocab" data-lesson-id="${escAttr(word.lessonId)}" data-vocab-index="${word.vocabIndex}">
                  ${isSaved ? '★ Guardada' : '☆ Guardar'}
                </button>
              </div>
            ` : '<p>Tu vocabulario aparecerá aquí.</p>'}
          </section>
        </div>
      </section>`;
  }

  /* -----------------------------------------------------------------------
     10. Nivel y módulos
     ----------------------------------------------------------------------- */
  function renderLevel(level) {
    const stats = getLevelStats(level);
    const tone = levelTone(level);
    const goals = (level.goals || []).map((goal) => `<span class="pill pill-purple">${esc(goal)}</span>`).join('');

    const modules = (level.modules || []).map((module) => {
      const moduleStats = getModuleStats(module);
      const lessons = (module.lessons || []).map((lesson, index) => {
        const complete = isLessonComplete(lesson.id);
        const done = completedStepCount(lesson.id);
        return `
          <a class="lesson-row ${complete ? 'is-complete' : ''}" href="#/lesson/${encodeURIComponent(lesson.id)}/rule"
             aria-label="${complete ? 'Lección completada: ' : ''}${escAttr(lesson.title)}">
            <span class="lesson-row-icon" aria-hidden="true">${complete ? '✓' : index + 1}</span>
            <span class="lesson-row-copy">
              <strong>${esc(lesson.title)}</strong>
              <small>${esc(lesson.subtitle)}</small>
            </span>
            <span class="lesson-row-meta">
              <span>${done}/${STEP_DEFS.length}</span>
              <span class="mini-progress" aria-hidden="true"><span style="--value:${Math.round((done / STEP_DEFS.length) * 100)}%"></span></span>
              <span aria-hidden="true">→</span>
            </span>
          </a>`;
      }).join('');

      return `
        <article class="module-card">
          <div class="module-head">
            <span class="module-icon" aria-hidden="true">${esc(module.icon || '◆')}</span>
            <div class="module-copy">
              <h2>${esc(module.title)}</h2>
              <p>${esc(module.summary)}</p>
            </div>
            <div class="module-progress" aria-label="Progreso del módulo: ${moduleStats.percent}%">
              <div class="progress-track"><span style="--value:${moduleStats.percent}%"></span></div>
              <div class="progress-meta"><span>${moduleStats.completedLessons}/${moduleStats.totalLessons}</span><span>${moduleStats.percent}%</span></div>
            </div>
          </div>
          <div class="lesson-list">${lessons}</div>
        </article>`;
    }).join('');

    return `
      <section class="page">
        <nav class="breadcrumb" aria-label="Migas de pan">
          <a href="#/home">Inicio</a><span aria-hidden="true">/</span><span aria-current="page">${esc(level.id)}</span>
        </nav>

        <header class="level-hero">
          <div>
            <span class="level-badge tone-${escAttr(tone)}">${esc(level.id)}</span>
            <h1>${esc(level.label)}</h1>
            <p>${esc(level.description)}</p>
            <div class="audio-row" style="margin-top:13px">${goals}</div>
          </div>
          <div class="level-hero-side">
            <div class="progress-ring" style="--ring-value:${stats.percent}; margin:0 auto" aria-hidden="true">
              <div class="progress-ring-inner"><strong>${stats.percent}%</strong><span>nivel</span></div>
            </div>
            <p style="text-align:center; margin:0; color:var(--muted); font-size:.78rem">
              ${stats.completedLessons} de ${stats.totalLessons} lecciones completas
            </p>
          </div>
        </header>

        <div class="section-head">
          <div>
            <h2>Módulos</h2>
            <p>Cuatro bloques progresivos, cada uno con dos lecciones.</p>
          </div>
          <span class="pill">${stats.completedSteps}/${stats.totalSteps} pasos</span>
        </div>
        <div class="module-list">${modules}</div>
      </section>`;
  }

  /* -----------------------------------------------------------------------
     11. Lección: estructura y pestañas
     ----------------------------------------------------------------------- */
  function renderLesson(lesson, stepId) {
    const done = completedStepCount(lesson.id);
    const percent = Math.round((done / STEP_DEFS.length) * 100);
    const complete = done === STEP_DEFS.length;
    const activeStep = STEP_DEFS.some((step) => step.id === stepId) ? stepId : 'rule';

    if (activeStep === 'practice') ensurePractice(lesson);

    const tabs = STEP_DEFS.map((step) => {
      const isDone = isStepDone(lesson.id, step.id);
      const isActive = step.id === activeStep;
      return `
        <button class="step-tab ${isDone ? 'is-complete' : ''}" type="button" role="tab"
                id="step-tab-${step.id}" data-step-tab="${step.id}"
                data-action="go-step" data-step="${step.id}"
                aria-selected="${isActive ? 'true' : 'false'}"
                aria-controls="lesson-panel" tabindex="${isActive ? '0' : '-1'}">
          <span class="step-number" aria-hidden="true">${step.number}</span>
          <span class="step-label">${esc(step.label)}</span>
          <span class="step-check" aria-hidden="true">✓</span>
        </button>`;
    }).join('');

    const prev = previousStepDef(activeStep);
    const next = nextStepDef(activeStep);
    const nextLesson = findNextLesson(lesson.id);

    const prevHref = prev
      ? `#/lesson/${encodeURIComponent(lesson.id)}/${prev.id}`
      : `#/level/${encodeURIComponent(lesson._levelId)}`;
    const nextHref = next
      ? `#/lesson/${encodeURIComponent(lesson.id)}/${next.id}`
      : (nextLesson
        ? `#/lesson/${encodeURIComponent(nextLesson.id)}/rule`
        : `#/level/${encodeURIComponent(lesson._levelId)}`);
    const nextLabel = next
      ? `Siguiente: ${next.short}`
      : (nextLesson ? 'Siguiente lección' : 'Volver al nivel');

    return `
      <section class="page">
        <nav class="breadcrumb" aria-label="Migas de pan">
          <a href="#/home">Inicio</a><span aria-hidden="true">/</span>
          <a href="#/level/${encodeURIComponent(lesson._levelId)}">${esc(lesson._levelId)}</a><span aria-hidden="true">/</span>
          <span>${esc(lesson._moduleTitle)}</span><span aria-hidden="true">/</span>
          <span aria-current="page">${esc(lesson.title)}</span>
        </nav>

        <header class="lesson-head">
          <div class="lesson-title-row">
            <div>
              <span class="pill pill-purple">${esc(lesson._levelId)} · ${esc(lesson._levelLabel)}</span>
              <h1>${esc(lesson.title)}</h1>
              <p>${esc(lesson.subtitle)}</p>
            </div>
            <span class="header-chip">${complete ? '✓ Completada' : `${done}/5 pasos`}</span>
          </div>
          <div class="lesson-meta">
            <span>⏱ ${esc(lesson.duration || '10 min')}</span>
            <span>▣ ${esc(lesson._moduleTitle)}</span>
            <span>◆ 5 micro-pasos</span>
          </div>
          <div class="lesson-progress-line">
            <div class="progress-track" aria-hidden="true">
              <span class="lesson-progress-fill" style="--value:${percent}%"></span>
            </div>
            <span class="lesson-progress-text">${done} de 5 pasos</span>
          </div>
        </header>

        <div class="step-tabs" role="tablist" aria-label="Pasos de la lección">${tabs}</div>

        <div id="lessonBannerHost">${complete ? renderCompletionBanner(lesson) : ''}</div>

        <div class="lesson-panel" id="lesson-panel" role="tabpanel"
             aria-labelledby="step-tab-${activeStep}" tabindex="0">
          ${renderStepPanel(lesson, activeStep)}
        </div>

        <nav class="lesson-nav" aria-label="Navegación entre pasos">
          <a class="btn btn-ghost" href="${prevHref}">← ${prev ? esc(prev.short) : 'Volver al nivel'}</a>
          <a class="btn btn-blue" href="${nextHref}">${esc(nextLabel)} →</a>
        </nav>
      </section>`;
  }

  function renderCompletionBanner(lesson) {
    const nextLesson = findNextLesson(lesson.id);
    const href = nextLesson
      ? `#/lesson/${encodeURIComponent(nextLesson.id)}/rule`
      : `#/level/${encodeURIComponent(lesson._levelId)}`;
    return `
      <div class="lesson-complete-banner" role="status">
        <span class="banner-icon" aria-hidden="true">🎉</span>
        <div>
          <h3>Lección completada</h3>
          <p>Has cerrado los cinco pasos. La constancia vale más que la prisa.</p>
        </div>
        <a class="btn btn-secondary btn-sm" href="${href}">${nextLesson ? 'Siguiente lección' : 'Volver al nivel'} →</a>
      </div>`;
  }

  function renderStepPanel(lesson, stepId) {
    if (stepId === 'vocab') return renderVocabPanel(lesson);
    if (stepId === 'listening') return renderListeningPanel(lesson);
    if (stepId === 'practice') return renderPracticePanel(lesson);
    if (stepId === 'writing') return renderWritingPanel(lesson);
    return renderRulePanel(lesson);
  }

  function renderMarkAction(lessonId, stepId, note) {
    const done = isStepDone(lessonId, stepId);
    return `
      <div class="step-actions">
        <span class="step-actions-note">${done ? 'Paso completado. Puedes repasarlo cuando quieras.' : esc(note)}</span>
        <button class="btn btn-secondary" type="button" data-action="mark-step" data-step="${escAttr(stepId)}"
                ${done ? 'disabled' : ''}>
          ${done ? '✓ Paso completado' : 'Marcar como completado'}
        </button>
      </div>`;
  }

  function markStep(lessonId, stepId) {
    const lesson = lessonIndex.get(lessonId);
    if (!lesson) return;
    if (isStepDone(lessonId, stepId)) return;

    const progress = ensureProgress(lessonId);
    progress.steps[stepId] = true;
    progress.updatedAt = Date.now();

    const allDone = STEP_DEFS.every((step) => progress.steps[step.id] === true);
    if (allDone) {
      progress.completed = true;
      progress.completedAt = progress.completedAt || Date.now();
    }

    state.lastLessonId = lessonId;
    state.lastStep = stepId;
    touchStreak();
    saveState();
    refreshLessonChrome(lesson);
    renderSidebar();
    announce(allDone ? 'Lección completada.' : 'Paso completado.');

    if (allDone) {
      showToast('¡Lección completada! Puedes seguir con la siguiente cuando quieras.');
    } else {
      showToast('Paso completado. Buen trabajo.');
    }
  }

  function refreshLessonChrome(lesson) {
    const current = getCurrentLesson();
    if (!current || current.id !== lesson.id) return;

    const done = completedStepCount(lesson.id);
    const percent = Math.round((done / STEP_DEFS.length) * 100);
    const fill = $('.lesson-progress-fill');
    const text = $('.lesson-progress-text');
    if (fill) fill.style.setProperty('--value', `${percent}%`);
    if (text) text.textContent = `${done} de 5 pasos`;

    $$('[data-step-tab]').forEach((tab) => {
      const stepId = tab.dataset.stepTab;
      const isDone = isStepDone(lesson.id, stepId);
      tab.classList.toggle('is-complete', isDone);
    });

    $$('[data-action="mark-step"]').forEach((button) => {
      if (isStepDone(lesson.id, button.dataset.step)) {
        button.disabled = true;
        button.textContent = '✓ Paso completado';
      }
    });

    const host = document.getElementById('lessonBannerHost');
    if (host) {
      if (done === STEP_DEFS.length) {
        if (!host.innerHTML.trim()) host.innerHTML = renderCompletionBanner(lesson);
      } else {
        host.innerHTML = '';
      }
    }

    const chip = $('.lesson-title-row .header-chip');
    if (chip) chip.textContent = done === STEP_DEFS.length ? '✓ Completada' : `${done}/5 pasos`;
  }

  /* -----------------------------------------------------------------------
     12. Paso 1 · Regla y ejemplos
     ----------------------------------------------------------------------- */
  function renderRulePanel(lesson) {
    const rule = lesson.rule || {};
    const points = (rule.points || []).map((point) => `
      <article class="concept-card">
        <h3>${esc(point.title)}</h3>
        <p>${esc(point.body)}</p>
      </article>`).join('');

    const table = rule.table ? `
      <div class="table-wrap">
        <table class="structure-table">
          <thead><tr>${(rule.table.headers || []).map((header) => `<th scope="col">${esc(header)}</th>`).join('')}</tr></thead>
          <tbody>${(rule.table.rows || []).map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>` : '';

    const examples = (rule.examples || []).map((example, index) => `
      <li class="example-row">
        <span class="example-num" aria-hidden="true">${index + 1}</span>
        <span class="example-copy">
          <span class="example-en" lang="en">${esc(example.en)}</span>
          <span class="example-es">${esc(example.es)}</span>
        </span>
        <button class="audio-btn" type="button" data-action="speak" data-speak="${escAttr(example.en)}"
                aria-label="Escuchar ejemplo ${index + 1}: ${escAttr(example.en)}">▶</button>
      </li>`).join('');

    return `
      <header class="content-head">
        <span class="step-kicker">Paso 1 de 5</span>
        <h2>Regla y ejemplos</h2>
        <p>Primero el patrón, después la práctica. Lee en bloques cortos y escucha cada ejemplo.</p>
      </header>

      <div class="content-card intro-card">
        <p>${esc(rule.intro)}</p>
      </div>

      <div class="concept-grid">${points}</div>
      ${table}

      <div class="callout">
        <span class="callout-icon" aria-hidden="true">⚠️</span>
        <div>
          <strong>Ojo con el español</strong>
          <p>${esc(rule.warning)}</p>
        </div>
      </div>

      <div class="section-block">
        <div class="section-head">
          <div><h3>Ejemplos con audio</h3><p>Escucha, repite en voz baja y fíjate en el ritmo.</p></div>
          <span class="pill pill-blue">${(rule.examples || []).length} ejemplos</span>
        </div>
        <ol class="example-list">${examples}</ol>
      </div>

      ${renderMarkAction(lesson.id, 'rule', 'Cuando el patrón te resulte claro, marca este paso.')}`;
  }

  /* -----------------------------------------------------------------------
     13. Paso 2 · Vocabulario clave
     ----------------------------------------------------------------------- */
  function renderVocabPanel(lesson) {
    const vocab = lesson.vocab || [];
    const savedCount = vocab.filter((_, index) => state.savedVocab.some((item) => item.id === `${lesson.id}::${index}`)).length;

    const cards = vocab.map((item, index) => {
      const id = `${lesson.id}::${index}`;
      const saved = state.savedVocab.some((entry) => entry.id === id);
      return `
        <article class="vocab-card ${saved ? 'is-saved' : ''}">
          <div class="vocab-top">
            <div>
              <h3 class="vocab-word" lang="en">${esc(item.en)}</h3>
              <span class="vocab-ipa">${esc(item.ipa)}</span><br>
              <span class="vocab-say">${esc(item.say)}</span>
            </div>
            <button class="audio-btn" type="button" data-action="speak" data-speak="${escAttr(item.en)}"
                    aria-label="Escuchar ${escAttr(item.en)}">▶</button>
          </div>
          <p class="vocab-meaning">${esc(item.es)}</p>
          <p class="vocab-example">“${esc(item.example)}”<br><span>${esc(item.exampleEs)}</span></p>
          <div class="vocab-actions">
            <button class="save-btn ${saved ? 'is-saved' : ''}" type="button"
                    data-action="toggle-vocab" data-lesson-id="${escAttr(lesson.id)}" data-vocab-index="${index}"
                    aria-pressed="${saved ? 'true' : 'false'}">
              ${saved ? '★ Guardada' : '☆ Guardar'}
            </button>
            <button class="audio-btn" type="button" data-action="speak" data-speak="${escAttr(item.example)}"
                    aria-label="Escuchar la frase de ejemplo de ${escAttr(item.en)}">¶</button>
          </div>
        </article>`;
    }).join('');

    return `
      <header class="content-head">
        <span class="step-kicker">Paso 2 de 5</span>
        <h2>Vocabulario clave</h2>
        <p>Palabras y chunks del tema. Guarda las que quieras repasar después en Tarjetas.</p>
      </header>

      <div class="vocab-toolbar">
        <span class="pill pill-purple">${savedCount}/${vocab.length} guardadas</span>
        <button class="btn btn-secondary btn-sm" type="button" data-action="save-all-vocab" data-lesson-id="${escAttr(lesson.id)}">
          ☆ Guardar todo el vocabulario
        </button>
      </div>

      <div class="vocab-grid">${cards}</div>

      ${renderMarkAction(lesson.id, 'vocab', 'Cuando hayas revisado las palabras y su pronunciación.')}`;
  }

  /* -----------------------------------------------------------------------
     14. Paso 3 · Escucha y voz
     ----------------------------------------------------------------------- */
  function renderListeningPanel(lesson) {
    const listening = lesson.listening || {};
    const supportsRecording = supportsShadowRecording();
    const phrases = (listening.phrases || []).map((phrase, index) => `
      <div class="listen-row">
        <span>
          <span class="listen-en" lang="en">${esc(phrase.en)}</span>
          <span class="listen-es">${esc(phrase.es)}</span>
        </span>
        <button class="audio-btn" type="button" data-action="speak" data-speak="${escAttr(phrase.en)}"
                aria-label="Escuchar frase ${index + 1}">▶</button>
      </div>`).join('');

    const shadows = (listening.shadow || []).map((phrase, index) => `
      <article class="shadow-card" data-shadow-card="${index}">
        <span class="pill pill-purple">Shadowing</span>
        <p class="shadow-target" lang="en">${esc(phrase.en)}</p>
        <p class="shadow-translation">${esc(phrase.es)}</p>
        <p class="shadow-focus">🎯 ${esc(phrase.focus || 'Imita el ritmo y las pausas.')}</p>
        <div class="shadow-actions">
          <button class="audio-btn" type="button" data-action="speak" data-speak="${escAttr(phrase.en)}"
                  aria-label="Escuchar frase de shadowing ${index + 1}">▶</button>
          <button class="record-btn" type="button" data-action="shadow-record" data-shadow-index="${index}"
                  aria-label="${supportsRecording ? `Grabar tu voz para la frase ${index + 1}` : `Grabar tu voz para la frase ${index + 1}: no disponible en este navegador`}" aria-pressed="false"
                  ${supportsRecording ? '' : 'disabled'}>
            ● Grabar
          </button>
        </div>
        <div class="shadow-result" data-shadow-result="${index}" role="status" aria-live="polite"></div>
        <div class="shadow-playback" data-shadow-playback="${index}"></div>
        <details class="manual-fallback" ${supportsRecording ? '' : 'open'}>
          <summary>${supportsRecording ? 'Comparar manualmente (sin micrófono)' : 'Sin micrófono: escribe lo que has dicho y compara'}</summary>
          <div class="manual-inner">
            <label class="sr-only" for="manual-shadow-${index}">Escribe lo que has dicho</label>
            <input class="text-input" id="manual-shadow-${index}" data-shadow-manual="${index}"
                   placeholder="Escribe lo que dijiste en inglés…" autocomplete="off">
            <button class="btn btn-ghost btn-sm" type="button" data-action="manual-shadow" data-shadow-index="${index}">Comparar</button>
          </div>
        </details>
      </article>`).join('');

    return `
      <header class="content-head">
        <span class="step-kicker">Paso 3 de 5</span>
        <h2>Escucha y voz</h2>
        <p>Primero escucha. Después repite en voz alta imitando el ritmo. La velocidad pausada está pensada para discriminar sonidos.</p>
      </header>

      <div class="audio-settings">
        <div class="field">
          <label class="field-label" for="voiceSelectLesson">Voz en inglés</label>
          <select class="select" id="voiceSelectLesson" data-voice-select>
            <option value="">Voz del sistema</option>
          </select>
        </div>
        <fieldset class="rate-field">
          <legend>Velocidad</legend>
          <div class="segmented" role="group" aria-label="Velocidad de lectura">
            <button class="rate-btn" type="button" data-rate="1" aria-pressed="false">1.0x</button>
            <button class="rate-btn" type="button" data-rate="0.75" aria-pressed="false">0.75x</button>
          </div>
        </fieldset>
      </div>

      ${listening.tip ? `<div class="callout info"><span class="callout-icon" aria-hidden="true">💡</span><div><strong>Consejo</strong><p>${esc(listening.tip)}</p></div></div>` : ''}

      <div class="section-block" style="margin-top:0">
        <div class="section-head">
          <div><h3>Frases para escuchar</h3><p>Puedes repetir cada frase tantas veces como necesites.</p></div>
          <span class="pill">${(listening.phrases || []).length} frases</span>
        </div>
        <div class="listen-list">${phrases}</div>
      </div>

      <div class="section-block">
        <div class="section-head">
          <div><h3>Práctica de shadowing</h3><p>Escucha, graba y compara. No hay penalización por intentarlo otra vez.</p></div>
        </div>
        ${supportsRecording
          ? '<div class="notice" style="margin-bottom:10px">El micrófono es opcional. Pulsa “Grabar”, acepta el permiso y pulsa “Detener” para escuchar tu voz. Si no, abre “Comparar manualmente”.</div>'
          : '<div class="notice" style="margin-bottom:10px">Este navegador no permite grabar audio. Usa la comparación manual: escribe lo que has dicho.</div>'}
        <div class="shadow-grid">${shadows}</div>
      </div>

      ${renderMarkAction(lesson.id, 'listening', 'Cuando hayas escuchado y repetido al menos una frase.')}`;
  }

  /* -----------------------------------------------------------------------
     15. Paso 4 · Práctica guiada
     ----------------------------------------------------------------------- */
  let practice = null;

  function ensurePractice(lesson) {
    if (!practice || practice.lessonId !== lesson.id) {
      practice = {
        lessonId: lesson.id,
        index: 0,
        solved: {},
        attempts: {},
        feedback: null,
        input: '',
        selected: [],
        finished: false
      };
    }
    return practice;
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededShuffle(array, seed) {
    const copy = [...array];
    let value = seed || 1;
    const random = () => {
      value ^= value << 13;
      value ^= value >>> 17;
      value ^= value << 5;
      return (value >>> 0) / 4294967296;
    };
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  }

  function tokenOrderFor(lesson, exerciseIndex, exercise) {
    return seededShuffle(
      exercise.tokens.map((_, index) => index),
      hashString(`${lesson.id}:${exerciseIndex}:${exercise.prompt}`)
    );
  }

  function renderPracticePanel(lesson) {
    const session = ensurePractice(lesson);
    const exercises = lesson.exercises || [];

    if (!exercises.length) {
      return `
        <header class="content-head"><span class="step-kicker">Paso 4 de 5</span><h2>Práctica guiada</h2></header>
        <div class="empty-state"><span class="empty-state-icon">🛠️</span><h3>Práctica en preparación</h3><p>Esta lección todavía no tiene ejercicios.</p></div>`;
    }

    if (session.finished) {
      const total = exercises.length;
      const solved = Object.keys(session.solved).filter((key) => session.solved[key]).length;
      return `
        <header class="content-head">
          <span class="step-kicker">Paso 4 de 5</span>
          <h2>Práctica completada</h2>
        </header>
        <div id="practiceRoot">
          <div class="practice-summary">
            <span class="summary-icon" aria-hidden="true">🎯</span>
            <h3>${solved} de ${total} ejercicios resueltos</h3>
            <p>Has practicado el patrón con opción múltiple, frases para completar y construcción de oraciones. Puedes repetir la práctica o pasar a la escritura.</p>
            <div class="summary-actions">
              <button class="btn btn-ghost" type="button" data-action="restart-practice">↺ Repetir práctica</button>
              <a class="btn btn-primary" href="#/lesson/${encodeURIComponent(lesson.id)}/writing">Ir a escritura →</a>
            </div>
          </div>
        </div>`;
    }

    const exercise = exercises[session.index];
    if (!exercise) {
      session.index = 0;
      return renderPracticePanel(lesson);
    }

    const solved = session.solved[session.index] === true;
    const feedback = session.feedback;
    const dots = exercises.map((_, index) => {
      const done = session.solved[index] === true;
      const current = index === session.index;
      return `<span class="practice-dot ${done ? 'is-done' : ''} ${current ? 'is-current' : ''}" aria-hidden="true"></span>`;
    }).join('');

    let body = '';

    if (exercise.type === 'choice') {
      body = `
        <div class="choice-list" role="group" aria-label="Elige la respuesta correcta">
          ${(exercise.options || []).map((option, index) => {
            const correct = solved && index === exercise.answer;
            const wrong = Boolean(feedback && !feedback.correct && feedback.option === index);
            return `
              <button class="choice-btn ${correct ? 'is-correct' : ''} ${wrong ? 'is-wrong' : ''}" type="button"
                      data-action="choice" data-option-index="${index}" ${solved ? 'disabled' : ''}>
                <span class="choice-key" aria-hidden="true">${String.fromCharCode(65 + index)}</span>
                <span>${esc(option)}</span>
              </button>`;
          }).join('')}
        </div>`;
    } else if (exercise.type === 'fill') {
      body = `
        <p class="fill-sentence">${formatPrompt(exercise.prompt)}</p>
        <div class="fill-row">
          <label class="sr-only" for="fillInput">Escribe la respuesta que completa la frase</label>
          <input class="text-input" id="fillInput" data-fill-input type="text"
                 value="${escAttr(session.input || '')}" autocomplete="off" spellcheck="false"
                 placeholder="Escribe la palabra o contracción…" ${solved ? 'readonly' : ''}>
          ${solved
            ? ''
            : '<button class="btn btn-blue" type="button" data-action="check-fill">Comprobar</button>'}
        </div>
        ${exercise.hint ? `<p class="hint-text">Pista: ${esc(exercise.hint)}</p>` : ''}`;
    } else if (exercise.type === 'build') {
      const order = tokenOrderFor(lesson, session.index, exercise);
      const selected = session.selected || [];
      const answerTokens = selected.map((tokenIndex) => `
        <button class="token-btn in-answer" type="button" data-action="remove-token" data-token-index="${tokenIndex}"
                aria-label="Quitar ${escAttr(exercise.tokens[tokenIndex])}">
          ${esc(exercise.tokens[tokenIndex])}
        </button>`).join('');
      const bankTokens = order.map((tokenIndex) => {
        const used = selected.includes(tokenIndex);
        return `
          <button class="token-btn" type="button" data-action="add-token" data-token-index="${tokenIndex}"
                  ${used || solved ? 'disabled' : ''}>
            ${esc(exercise.tokens[tokenIndex])}
          </button>`;
      }).join('');

      body = `
        <div class="build-answer ${selected.length ? '' : 'is-empty'}" aria-label="Tu oración">${answerTokens}</div>
        <div class="token-bank" role="group" aria-label="Fichas de palabras">${bankTokens}</div>
        <div class="exercise-actions">
          <button class="btn btn-ghost btn-sm" type="button" data-action="reset-build" ${solved ? 'disabled' : ''}>↺ Reiniciar</button>
          ${solved
            ? ''
            : '<button class="btn btn-blue" type="button" data-action="check-build">Comprobar</button>'}
        </div>`;
    }

    return `
      <header class="content-head">
        <span class="step-kicker">Paso 4 de 5</span>
        <h2>Práctica guiada</h2>
        <p>Un ejercicio a la vez. Recibirás una explicación amable justo después de responder.</p>
      </header>

      <div id="practiceRoot">
        <div class="practice-top">
          <div class="practice-dots" aria-hidden="true">${dots}</div>
          <span class="practice-count">Ejercicio ${session.index + 1} de ${exercises.length}</span>
        </div>
        <article class="exercise-card">
          <span class="exercise-type">${esc(TYPE_LABELS[exercise.type] || 'Práctica')}</span>
          <p class="exercise-prompt" id="exercisePrompt">${esc(exercise.prompt)}</p>
          ${body}
          <div class="feedback ${feedback ? 'is-visible' : ''} ${feedback ? (feedback.correct ? 'is-correct' : 'is-wrong') : ''}"
               role="status" aria-live="polite">
            ${feedback ? `
              <div class="feedback-title">${feedback.correct ? '✓ Correcto' : '↻ Casi. Prueba otra vez'}</div>
              <p>${esc(feedback.explanation)}</p>` : ''}
          </div>
          <div class="exercise-actions">
            <span class="step-actions-note">${solved ? 'Puedes pasar al siguiente ejercicio.' : 'Sin prisa: puedes intentarlo de nuevo.'}</span>
            ${solved ? `<button class="btn btn-blue" type="button" data-action="next-exercise">${session.index === exercises.length - 1 ? 'Ver resumen' : 'Siguiente'} →</button>` : ''}
          </div>
        </article>
      </div>`;
  }

  function renderPracticeRoot(lesson) {
    const root = document.getElementById('practiceRoot');
    if (!root) return;
    const session = ensurePractice(lesson);
    const exercises = lesson.exercises || [];

    if (session.finished) {
      const total = exercises.length;
      const solved = Object.keys(session.solved).filter((key) => session.solved[key]).length;
      root.innerHTML = `
        <div class="practice-summary">
          <span class="summary-icon" aria-hidden="true">🎯</span>
          <h3>${solved} de ${total} ejercicios resueltos</h3>
          <p>Has practicado el patrón con opción múltiple, frases para completar y construcción de oraciones. Puedes repetir la práctica o pasar a la escritura.</p>
          <div class="summary-actions">
            <button class="btn btn-ghost" type="button" data-action="restart-practice">↺ Repetir práctica</button>
            <a class="btn btn-primary" href="#/lesson/${encodeURIComponent(lesson.id)}/writing">Ir a escritura →</a>
          </div>
        </div>`;
      return;
    }

    const exercise = exercises[session.index];
    if (!exercise) return;
    const solved = session.solved[session.index] === true;
    const feedback = session.feedback;
    let body = '';

    if (exercise.type === 'choice') {
      body = `
        <div class="choice-list" role="group" aria-label="Elige la respuesta correcta">
          ${(exercise.options || []).map((option, index) => {
            const correct = solved && index === exercise.answer;
            const wrong = Boolean(feedback && !feedback.correct && feedback.option === index);
            return `
              <button class="choice-btn ${correct ? 'is-correct' : ''} ${wrong ? 'is-wrong' : ''}" type="button"
                      data-action="choice" data-option-index="${index}" ${solved ? 'disabled' : ''}>
                <span class="choice-key" aria-hidden="true">${String.fromCharCode(65 + index)}</span>
                <span>${esc(option)}</span>
              </button>`;
          }).join('')}
        </div>`;
    } else if (exercise.type === 'fill') {
      body = `
        <p class="fill-sentence">${formatPrompt(exercise.prompt)}</p>
        <div class="fill-row">
          <label class="sr-only" for="fillInput">Escribe la respuesta que completa la frase</label>
          <input class="text-input" id="fillInput" data-fill-input type="text"
                 value="${escAttr(session.input || '')}" autocomplete="off" spellcheck="false"
                 placeholder="Escribe la palabra o contracción…" ${solved ? 'readonly' : ''}>
          ${solved
            ? ''
            : '<button class="btn btn-blue" type="button" data-action="check-fill">Comprobar</button>'}
        </div>
        ${exercise.hint ? `<p class="hint-text">Pista: ${esc(exercise.hint)}</p>` : ''}`;
    } else if (exercise.type === 'build') {
      const order = tokenOrderFor(lesson, session.index, exercise);
      const selected = session.selected || [];
      const answerTokens = selected.map((tokenIndex) => `
        <button class="token-btn in-answer" type="button" data-action="remove-token" data-token-index="${tokenIndex}"
                aria-label="Quitar ${escAttr(exercise.tokens[tokenIndex])}">
          ${esc(exercise.tokens[tokenIndex])}
        </button>`).join('');
      const bankTokens = order.map((tokenIndex) => {
        const used = selected.includes(tokenIndex);
        return `
          <button class="token-btn" type="button" data-action="add-token" data-token-index="${tokenIndex}"
                  ${used || solved ? 'disabled' : ''}>
            ${esc(exercise.tokens[tokenIndex])}
          </button>`;
      }).join('');

      body = `
        <div class="build-answer ${selected.length ? '' : 'is-empty'}" aria-label="Tu oración">${answerTokens}</div>
        <div class="token-bank" role="group" aria-label="Fichas de palabras">${bankTokens}</div>
        <div class="exercise-actions">
          <button class="btn btn-ghost btn-sm" type="button" data-action="reset-build" ${solved ? 'disabled' : ''}>↺ Reiniciar</button>
          ${solved
            ? ''
            : '<button class="btn btn-blue" type="button" data-action="check-build">Comprobar</button>'}
        </div>`;
    }

    const dots = exercises.map((_, index) => {
      const done = session.solved[index] === true;
      const current = index === session.index;
      return `<span class="practice-dot ${done ? 'is-done' : ''} ${current ? 'is-current' : ''}" aria-hidden="true"></span>`;
    }).join('');

    root.innerHTML = `
      <div class="practice-top">
        <div class="practice-dots" aria-hidden="true">${dots}</div>
        <span class="practice-count">Ejercicio ${session.index + 1} de ${exercises.length}</span>
      </div>
      <article class="exercise-card">
        <span class="exercise-type">${esc(TYPE_LABELS[exercise.type] || 'Práctica')}</span>
        <p class="exercise-prompt" id="exercisePrompt">${esc(exercise.prompt)}</p>
        ${body}
        <div class="feedback ${feedback ? 'is-visible' : ''} ${feedback ? (feedback.correct ? 'is-correct' : 'is-wrong') : ''}"
             role="status" aria-live="polite">
          ${feedback ? `
            <div class="feedback-title">${feedback.correct ? '✓ Correcto' : '↻ Casi. Prueba otra vez'}</div>
            <p>${esc(feedback.explanation)}</p>` : ''}
        </div>
        <div class="exercise-actions">
          <span class="step-actions-note">${solved ? 'Puedes pasar al siguiente ejercicio.' : 'Sin prisa: puedes intentarlo de nuevo.'}</span>
          ${solved ? `<button class="btn btn-blue" type="button" data-action="next-exercise">${session.index === exercises.length - 1 ? 'Ver resumen' : 'Siguiente'} →</button>` : ''}
        </div>
      </article>`;
  }

  /* -----------------------------------------------------------------------
     16. Paso 5 · Escritura corta
     ----------------------------------------------------------------------- */
  function getWritingDraft(lesson) {
    if (!state.writings[lesson.id]) {
      state.writings[lesson.id] = { text: '', checks: [], savedAt: null, updatedAt: null };
    }
    return state.writings[lesson.id];
  }

  function renderWritingPanel(lesson) {
    const writing = lesson.writing || {};
    const draft = getWritingDraft(lesson);
    const words = countWords(draft.text);
    const minWords = Number(writing.minWords) || 20;
    const ready = words >= minWords;
    const done = isStepDone(lesson.id, 'writing');

    const checklist = (writing.checklist || []).map((item, index) => `
      <label class="check-item">
        <input type="checkbox" data-check-index="${index}" ${draft.checks && draft.checks[index] ? 'checked' : ''}>
        <span>${esc(item)}</span>
      </label>`).join('');

    return `
      <header class="content-head">
        <span class="step-kicker">Paso 5 de 5</span>
        <h2>Escritura corta</h2>
        <p>Un reto breve para cerrar la lección. No busques la perfección: busca comunicar la idea.</p>
      </header>

      <div class="writing-prompt">
        <h3>✍️ Tu reto</h3>
        <p>${esc(writing.prompt)}</p>
      </div>

      <div class="content-card">
        <h3>Checklist antes de guardar</h3>
        <ul class="checklist">${checklist}</ul>

        <div class="writing-toolbar">
          <label class="field-label" for="writingText">Tu texto en inglés</label>
          <span class="word-counter ${ready ? 'is-ready' : ''}" data-word-count>${words} / ${minWords} palabras</span>
        </div>
        <textarea class="textarea" id="writingText" data-writing-input data-writing-lesson="${escAttr(lesson.id)}"
                  placeholder="Write here in English…" spellcheck="true">${esc(draft.text || '')}</textarea>

        <div class="writing-footer">
          <span class="step-actions-note">${done ? 'Escritura guardada. Puedes editarla y volver a guardar.' : `Objetivo suave: ${minWords} palabras o más.`}</span>
          <button class="btn btn-blue" type="button" data-action="save-writing" data-lesson-id="${escAttr(lesson.id)}">
            ${done ? 'Guardar cambios' : 'Guardar y completar'}
          </button>
        </div>

        ${draft.savedAt ? `<p class="saved-note">✓ Guardado el ${esc(formatShortDate(draft.savedAt))}</p>` : ''}
      </div>

      <details class="model-answer">
        <summary>Ver ejemplo modelo (después de intentarlo)</summary>
        <div class="model-answer-body">
          <p lang="en">${esc(writing.model)}</p>
        </div>
      </details>`;
  }

  /* -----------------------------------------------------------------------
     17. Tarjetas de repaso
     ----------------------------------------------------------------------- */
  const flashState = { index: 0, flipped: false };

  function renderFlashcards() {
    const saved = state.savedVocab;
    if (!saved.length) {
      return `
        <section class="page">
          <header class="page-head">
            <div>
              <p class="eyebrow">Repaso espaciado</p>
              <h1>Tarjetas de repaso</h1>
              <p class="page-sub">Guarda vocabulario desde cualquier lección y repásalo con tarjetas que giran.</p>
            </div>
            <span class="header-chip">▣ 0 guardadas</span>
          </header>
          <div class="empty-state">
            <span class="empty-state-icon">▣</span>
            <h2>Aún no hay tarjetas</h2>
            <p>En el paso 2 de cada lección puedes guardar palabras y chunks. Aparecerán aquí con su audio, significado y ejemplo.</p>
            <a class="btn btn-primary" href="#/level/A1">Explorar A1</a>
          </div>
        </section>`;
    }

    if (flashState.index >= saved.length) flashState.index = 0;
    if (flashState.index < 0) flashState.index = saved.length - 1;
    const card = saved[flashState.index];
    const lesson = lessonIndex.get(card.lessonId);
    const levelId = lesson ? lesson._levelId : 'A1';
    const percent = Math.round(((flashState.index + 1) / saved.length) * 100);

    return `
      <section class="page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Repaso espaciado</p>
            <h1>Tarjetas de repaso</h1>
            <p class="page-sub">Toca la tarjeta para girarla. Escucha la palabra y recupera el significado antes de mirar.</p>
          </div>
          <span class="header-chip">▣ ${saved.length} guardadas</span>
        </header>

        <div class="flash-toolbar">
          <span class="flash-toolbar-info">${levelId} · ${lesson ? esc(lesson.title) : 'Vocabulario guardado'}</span>
          <div class="flash-toolbar-actions">
            <button class="btn btn-ghost btn-sm" type="button" data-action="flash-shuffle">⇄ Mezclar</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="speak" data-speak="${escAttr(card.en)}">▶ Escuchar</button>
          </div>
        </div>

        <div class="progress-track" aria-hidden="true"><span style="--value:${percent}%"></span></div>

        <div class="flashcard-stage">
          <div class="flashcard ${flashState.flipped ? 'is-flipped' : ''}" data-flash-card role="button" tabindex="0"
               data-action="flip-card" aria-pressed="${flashState.flipped ? 'true' : 'false'}"
               aria-label="Tarjeta de vocabulario: ${escAttr(card.en)}. Pulsa para girar.">
            <div class="flashcard-inner">
              <div class="flash-face front">
                <span class="flash-label">Inglés</span>
                <h2 class="flash-word" lang="en">${esc(card.en)}</h2>
                <p class="flash-ipa">${esc(card.ipa)}</p>
                <p class="flash-say">${esc(card.say)}</p>
                <p class="flash-hint">Toca la tarjeta para ver el significado</p>
              </div>
              <div class="flash-face back">
                <span class="flash-label">Significado</span>
                <p class="flash-meaning">${esc(card.es)}</p>
                <p class="flash-example" lang="en">“${esc(card.example)}”</p>
                <p class="flash-example-es">${esc(card.exampleEs)}</p>
                <p class="flash-hint">Toca de nuevo para volver al inglés</p>
              </div>
            </div>
          </div>
        </div>

        <div class="flash-controls">
          <button class="icon-btn" type="button" data-action="flash-prev" aria-label="Tarjeta anterior">←</button>
          <button class="btn btn-secondary btn-sm" type="button" data-action="flip-card">Girar tarjeta</button>
          <button class="icon-btn" type="button" data-action="flash-next" aria-label="Tarjeta siguiente">→</button>
          <span class="flash-index">${flashState.index + 1} / ${saved.length}</span>
        </div>

        <button class="flash-remove" type="button" data-action="flash-remove">Quitar esta tarjeta</button>
        <p class="flash-tip">Consejo: di la palabra en voz alta antes de girar. La recuperación activa es la que más fortalece la memoria.</p>
      </section>`;
  }

  /* -----------------------------------------------------------------------
     18. Progreso, exportación e importación
     ----------------------------------------------------------------------- */
  function renderProgress() {
    const overall = getOverallStats();
    const levelRows = CURRICULUM.levels.map((level) => {
      const stats = getLevelStats(level);
      return `
        <div class="level-progress-row tone-${escAttr(levelTone(level))}">
          <span class="level-badge">${esc(level.id)}</span>
          <div class="level-progress-copy">
            <strong>${esc(level.label)}</strong>
            <small>${stats.completedLessons}/${stats.totalLessons} lecciones · ${stats.completedSteps}/${stats.totalSteps} pasos</small>
            <div class="progress-track" aria-hidden="true" style="margin-top:6px"><span style="--value:${stats.percent}%"></span></div>
          </div>
          <span class="level-progress-value">${stats.percent}%</span>
        </div>`;
    }).join('');

    const a1 = levelIndex.get('A1');
    const b1 = levelIndex.get('B1');
    const achievements = [
      { icon: '🌱', title: 'Primer paso', desc: 'Completa una lección', unlocked: overall.completedLessons >= 1 },
      { icon: '🔥', title: 'Racha de 3', desc: 'Practica 3 días', unlocked: state.streak.count >= 3 },
      { icon: '▣', title: 'Coleccionista', desc: 'Guarda 10 palabras', unlocked: state.savedVocab.length >= 10 },
      { icon: '🧭', title: 'Base A1', desc: 'Completa A1', unlocked: a1 ? getLevelStats(a1).percent === 100 : false },
      { icon: '🚀', title: 'Salto B1', desc: 'Completa B1', unlocked: b1 ? getLevelStats(b1).percent === 100 : false },
      { icon: '✦', title: 'Media ruta', desc: 'Llega al 50% total', unlocked: overall.percent >= 50 }
    ].map((item) => `
      <div class="achievement ${item.unlocked ? 'is-unlocked' : ''}">
        <span class="achievement-icon" aria-hidden="true">${item.icon}</span>
        <span><strong>${esc(item.title)}</strong><small>${esc(item.desc)}</small></span>
      </div>`).join('');

    return `
      <section class="page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Tu recorrido</p>
            <h1>Mi progreso</h1>
            <p class="page-sub">Cada micro-paso cuenta. Exporta tu progreso para llevarlo a otro navegador o hacer una copia de seguridad.</p>
          </div>
        </header>

        <section class="progress-hero">
          <div class="progress-ring progress-ring-large" style="--ring-value:${overall.percent}" aria-hidden="true">
            <div class="progress-ring-inner"><strong>${overall.percent}%</strong><span>ruta total</span></div>
          </div>
          <div>
            <h2>${overall.completedLessons} de ${overall.totalLessons} lecciones completadas</h2>
            <p>Has completado ${overall.completedSteps} de ${overall.totalSteps} micro-pasos.</p>
            <div class="stat-grid">
              <article class="stat-card"><span class="stat-icon" aria-hidden="true">🔥</span><span class="stat-copy"><strong>${state.streak.count}</strong><span>días de racha</span></span></article>
              <article class="stat-card"><span class="stat-icon" aria-hidden="true">▣</span><span class="stat-copy"><strong>${state.savedVocab.length}</strong><span>palabras guardadas</span></span></article>
              <article class="stat-card"><span class="stat-icon" aria-hidden="true">✍</span><span class="stat-copy"><strong>${Object.keys(state.writings).filter((id) => state.writings[id].savedAt).length}</strong><span>escrituras guardadas</span></span></article>
            </div>
          </div>
        </section>

        <section class="section-block">
          <div class="section-head"><div><h2>Progreso por nivel</h2><p>Azul, morado y dorado: tres señales de avance.</p></div></div>
          <div class="level-progress-list">${levelRows}</div>
        </section>

        <section class="section-block">
          <div class="section-head"><div><h2>Logros suaves</h2><p>Sin presión: son señales, no obligaciones.</p></div></div>
          <div class="achievement-grid">${achievements}</div>
        </section>

        <section class="section-block">
          <div class="section-head"><div><h2>Datos y copia de seguridad</h2><p>Todo se guarda en este navegador con localStorage.</p></div></div>
          <div class="panel">
            <div class="data-actions">
              <button class="btn btn-secondary" type="button" data-action="export-progress">↓ Exportar progreso JSON</button>
              <button class="btn btn-ghost" type="button" data-action="import-progress">↑ Importar progreso JSON</button>
              <button class="btn btn-ghost" type="button" data-action="reset-progress">↺ Reiniciar progreso</button>
              <input type="file" accept="application/json,.json" data-import-file hidden>
            </div>
            <p class="data-note">La importación sustituye el progreso actual después de pedir confirmación. Incluye lecciones, escrituras, tarjetas y racha.</p>
          </div>
        </section>
      </section>`;
  }

  function exportProgress() {
    const payload = {
      app: 'LoomEng',
      schema: APP_VERSION,
      exportedAt: new Date().toISOString(),
      state
    };
    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      const date = todayKey();
      anchor.href = url;
      anchor.download = `loomeng-progreso-${date}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast('Progreso exportado en JSON.');
    } catch (error) {
      showToast('No se pudo exportar el progreso.');
    }
  }

  function isImportableState(raw) {
    const isPlainObject = (value) => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
    const stateKeys = ['progress', 'writings', 'savedVocab', 'learnedVerbs', 'streak', 'theme', 'focus', 'voiceURI', 'rate', 'lastLessonId', 'lastStep', 'version'];
    const hasStateKeys = (value) => stateKeys.some((key) => Object.prototype.hasOwnProperty.call(value, key));
    if (!isPlainObject(raw)) return false;
    if (Object.prototype.hasOwnProperty.call(raw, 'app')) {
      return raw.app === 'LoomEng' && isPlainObject(raw.state) && hasStateKeys(raw.state);
    }
    if (Object.prototype.hasOwnProperty.call(raw, 'state')) {
      return isPlainObject(raw.state) && hasStateKeys(raw.state);
    }
    if (Object.prototype.hasOwnProperty.call(raw, 'data')) {
      return isPlainObject(raw.data) && hasStateKeys(raw.data);
    }
    return hasStateKeys(raw);
  }

  function importProgressFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!isImportableState(parsed)) {
          showToast('El archivo no es un JSON válido de LoomEng.');
          announce('El archivo no es un JSON válido de LoomEng.');
          return;
        }
        const confirmed = window.confirm(
          '¿Importar este progreso? Se sustituirá el progreso actual de LoomEng en este navegador.'
        );
        if (!confirmed) return;
        state = sanitizeState(parsed);
        saveState();
        applyTheme();
        applyFocus();
        updateAudioControls();
        renderCurrentRoute();
        renderSidebar();
        showToast('Progreso importado correctamente.');
        announce('Progreso importado.');
      } catch (error) {
        showToast('El archivo no es un JSON válido de LoomEng.');
      }
    };
    reader.onerror = () => showToast('No se pudo leer el archivo.');
    reader.readAsText(file);
  }

  function resetProgress() {
    const confirmed = window.confirm(
      '¿Reiniciar todo el progreso? Se borrarán lecciones, escrituras, tarjetas y racha. El tema se mantendrá.'
    );
    if (!confirmed) return;
    const theme = state.theme;
    state = defaultState();
    state.theme = theme;
    practice = null;
    flashState.index = 0;
    flashState.flipped = false;
    saveState();
    applyTheme();
    applyFocus();
    renderCurrentRoute();
    renderSidebar();
    showToast('Progreso reiniciado. Puedes empezar de nuevo cuando quieras.');
  }

  /* -----------------------------------------------------------------------
     18b. Biblioteca de apoyo: tiempos, verbos y recursos gratuitos
     ----------------------------------------------------------------------- */
  const referenceFilters = {
    tenseLevel: 'all',
    verbLevel: 'all',
    verbOnlyPending: false,
    verbQuery: '',
    songLevel: 'all',
    songStructure: 'all',
    songQuery: ''
  };

  function referenceLevels() {
    return CURRICULUM.levels.map((level) => level.id);
  }

  function toneForLevel(levelId) {
    const level = levelIndex.get(levelId);
    return level ? levelTone(level) : 'blue';
  }

  function renderTenses() {
    const activeLevel = referenceFilters.tenseLevel;
    const levels = referenceLevels();
    const filterButtons = ['all'].concat(levels).map((level) => {
      const count = level === 'all' ? TENSES.length : TENSES.filter((tense) => tense.level === level).length;
      const active = activeLevel === level;
      return `
        <button class="filter-chip ${active ? 'is-active' : ''}" type="button"
                data-action="filter-tense-level" data-level="${escAttr(level)}" aria-pressed="${active ? 'true' : 'false'}">
          ${level === 'all' ? 'Todos' : esc(level)} <span class="filter-count">${count}</span>
        </button>`;
    }).join('');

    const cards = TENSES.map((tense) => {
      const tone = toneForLevel(tense.level);
      const related = tense.lessonId ? lessonIndex.get(tense.lessonId) : null;
      const visible = activeLevel === 'all' || tense.level === activeLevel;
      const uses = (tense.uses || []).map((item) => `<li>${esc(item)}</li>`).join('');
      const forms = (tense.forms || []).map((form) => `
        <div class="tense-form-row">
          <span class="tense-form-label">${esc(form.label)}</span>
          <code class="tense-form-pattern" lang="en">${esc(form.pattern)}</code>
        </div>`).join('');
      const signals = (tense.signals || []).map((signal) => `<span class="pill pill-amber" lang="en">${esc(signal)}</span>`).join('');
      const examples = (tense.examples || []).map((example, index) => `
        <li class="tense-example">
          <span class="tense-example-copy">
            <span class="tense-example-en" lang="en">${esc(example.en)}</span>
            <span class="tense-example-es">${esc(example.es)}</span>
          </span>
          <button class="audio-btn" type="button" data-action="speak" data-speak="${escAttr(example.en)}"
                  aria-label="Escuchar ejemplo ${index + 1} de ${escAttr(tense.name)}">▶</button>
        </li>`).join('');
      const firstExample = tense.examples && tense.examples[0] ? `. ${tense.examples[0].en}` : '';

      return `
        <article class="tense-card tone-${escAttr(tone)}" data-tense-card data-level="${escAttr(tense.level)}" ${visible ? '' : 'hidden'}>
          <header class="tense-card-head">
            <div class="tense-title-group">
              <span class="level-badge tone-${escAttr(tone)}">${esc(tense.level)}</span>
              <div>
                <h2 class="tense-name" lang="en">${esc(tense.name)}</h2>
                <p class="tense-name-es">${esc(tense.nameEs)}</p>
              </div>
            </div>
            <button class="audio-btn" type="button" data-action="speak"
                    data-speak="${escAttr(tense.name + firstExample)}"
                    aria-label="Escuchar ${escAttr(tense.name)} y un ejemplo">▶</button>
          </header>
          <p class="tense-summary">${esc(tense.use)}</p>
          <div class="tense-formula">
            <span class="tense-formula-label">Fórmula</span>
            <code lang="en">${esc(tense.formula)}</code>
          </div>
          <div class="tense-columns">
            <section class="tense-section" aria-label="Usos y formas">
              <h3>¿Cuándo se usa?</h3>
              <ul class="tense-uses">${uses}</ul>
              <div class="tense-forms">${forms}</div>
            </section>
            <section class="tense-section" aria-label="Ejemplos y señales">
              <h3>Ejemplos con audio</h3>
              <ul class="tense-examples">${examples}</ul>
              <div class="tense-signals"><span class="tense-signals-label">Señales:</span>${signals}</div>
            </section>
          </div>
          <div class="callout tense-mistake">
            <span class="callout-icon" aria-hidden="true">⚠️</span>
            <div>
              <strong>Error típico</strong>
              <p>${esc(tense.mistake)}</p>
            </div>
          </div>
          <footer class="tense-footer">
            <a class="btn btn-secondary btn-sm" href="#/level/${encodeURIComponent(tense.level)}">Explorar nivel ${esc(tense.level)}</a>
            ${related ? `<a class="btn btn-ghost btn-sm" href="#/lesson/${encodeURIComponent(related.id)}/rule">Lección relacionada: ${esc(related.title)} →</a>` : ''}
          </footer>
        </article>`;
    }).join('');

    const initialLabel = activeLevel === 'all'
      ? `Mostrando los ${TENSES.length} tiempos de la ruta.`
      : `Mostrando ${TENSES.filter((tense) => tense.level === activeLevel).length} tiempos de ${activeLevel}.`;

    return `
      <section class="page reference-page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Biblioteca de gramática</p>
            <h1>Tiempos gramaticales</h1>
            <p class="page-sub">Cada tiempo en su nivel MCER: fórmula, usos, formas, ejemplos con audio y el error que más se repite. Filtra por nivel o repasa de arriba abajo.</p>
          </div>
          <span class="header-chip">◷ ${TENSES.length} tiempos</span>
        </header>

        <div class="reference-toolbar" role="group" aria-label="Filtrar tiempos por nivel">${filterButtons}</div>
        <p class="reference-result-count" data-tense-count aria-live="polite">${initialLabel}</p>

        <div class="tense-list" data-tense-list>
          ${cards || '<div class="empty-state"><h2>Sin tiempos cargados</h2><p>Revisa src/data/tenses.js.</p></div>'}
        </div>

        <p class="reference-footnote">¿Quieres contrastar una explicación? Visita la sección de <a href="#/resources">Recursos gratuitos</a> y elige Cambridge Grammar, British Council o Perfect English Grammar.</p>
      </section>`;
  }

  function applyTenseFilters() {
    const level = referenceFilters.tenseLevel;
    $$('[data-action="filter-tense-level"]').forEach((button) => {
      const active = (button.dataset.level || 'all') === level;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    let shown = 0;
    $$('[data-tense-card]').forEach((card) => {
      const match = level === 'all' || card.dataset.level === level;
      card.hidden = !match;
      if (match) shown += 1;
    });

    const count = document.querySelector('[data-tense-count]');
    if (count) {
      count.textContent = level === 'all'
        ? `Mostrando los ${shown} tiempos de la ruta.`
        : `Mostrando ${shown} ${shown === 1 ? 'tiempo' : 'tiempos'} de ${level}.`;
    }
  }

  function verbAudioText(verb) {
    if (verb.say) return verb.say;
    return [verb.base, verb.past, verb.participle, verb.gerund].filter(Boolean).join(', ').replace(/\s*\/\s*/g, ', ');
  }

  function isVerbLearned(verbId) {
    return state.learnedVerbs.includes(verbId);
  }

  function verbMatchesQuery(verb, query) {
    const terms = foldText(query).split(/[^a-z0-9']+/).filter(Boolean);
    if (!terms.length) return true;
    const tokens = foldText([
      verb.base,
      verb.past,
      verb.participle,
      verb.gerund,
      verb.es
    ].join(' ')).split(/[^a-z0-9']+/).filter(Boolean);
    return terms.every((term) => tokens.some((token) => token === term || token.startsWith(term)));
  }

  function verbVisible(verb) {
    const filters = referenceFilters;
    if (filters.verbLevel !== 'all' && verb.level !== filters.verbLevel) return false;
    if (filters.verbOnlyPending && isVerbLearned(verb.id)) return false;
    return verbMatchesQuery(verb, filters.verbQuery);
  }

  function verbCountText(shown, total) {
    if (!referenceFilters.verbQuery.trim() && referenceFilters.verbLevel === 'all' && !referenceFilters.verbOnlyPending) {
      return `Mostrando los ${total} verbos esenciales A1–C1.`;
    }
    return `Mostrando ${shown} de ${total} verbos.`;
  }

  function renderVerbCard(verb) {
    const learned = isVerbLearned(verb.id);
    const tone = toneForLevel(verb.level);
    const audioText = verbAudioText(verb);
    return `
      <article class="verb-card ${learned ? 'is-learned' : ''}" data-verb-card data-verb-id="${escAttr(verb.id)}"
               data-level="${escAttr(verb.level)}" data-learned="${learned ? 'true' : 'false'}" ${verbVisible(verb) ? '' : 'hidden'}>
        <header class="verb-card-head">
          <div class="verb-title">
            <span class="level-badge tone-${escAttr(tone)}">${esc(verb.level)}</span>
            <h2 class="verb-base" lang="en">${esc(verb.base)}</h2>
          </div>
          <button class="audio-btn" type="button" data-action="speak" data-speak="${escAttr(audioText)}"
                  aria-label="Escuchar ${escAttr(verb.base)}, ${escAttr(verb.past)}, ${escAttr(verb.participle)}, ${escAttr(verb.gerund || '')}">▶</button>
        </header>
        <p class="verb-es">${esc(verb.es)}</p>
        <dl class="verb-forms">
          <div><dt>Base</dt><dd lang="en">${esc(verb.base)}</dd></div>
          <div><dt>Pasado</dt><dd lang="en">${esc(verb.past)}</dd></div>
          <div><dt>Participio</dt><dd lang="en">${esc(verb.participle)}</dd></div>
          <div><dt>Gerundio</dt><dd lang="en">${esc(verb.gerund || '—')}</dd></div>
        </dl>
        <p class="verb-example" lang="en">“${esc(verb.example)}”</p>
        <p class="verb-example-es">${esc(verb.exampleEs)}</p>
        <footer class="verb-card-footer">
          <button class="save-btn verb-learn-btn ${learned ? 'is-saved' : ''}" type="button"
                  data-action="toggle-verb-learned" data-verb-id="${escAttr(verb.id)}" aria-pressed="${learned ? 'true' : 'false'}">
            ${learned ? '✓ Aprendido' : '○ Marcar como aprendido'}
          </button>
        </footer>
      </article>`;
  }

  function updateVerbProgressUI() {
    const learnedCount = VERBS.filter((verb) => isVerbLearned(verb.id)).length;
    const percent = VERBS.length ? Math.round((learnedCount / VERBS.length) * 100) : 0;
    const label = document.querySelector('[data-verb-progress-label]');
    const bar = document.querySelector('[data-verb-progress-bar]');
    if (label) label.textContent = `${learnedCount} de ${VERBS.length} verbos aprendidos (${percent}%)`;
    if (bar) bar.style.setProperty('--value', `${percent}%`);
  }

  function applyVerbFilters() {
    const query = referenceFilters.verbQuery.trim();
    let shown = 0;

    $$('[data-verb-card]').forEach((card) => {
      const verb = verbIndex.get(card.dataset.verbId);
      if (!verb) return;
      const match = verbVisible(verb);
      card.hidden = !match;
      if (match) shown += 1;
    });

    $$('[data-action="filter-verb-level"]').forEach((button) => {
      const active = (button.dataset.level || 'all') === referenceFilters.verbLevel;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const pendingButton = document.querySelector('[data-action="toggle-verb-pending"]');
    if (pendingButton) {
      pendingButton.classList.toggle('is-active', referenceFilters.verbOnlyPending);
      pendingButton.setAttribute('aria-pressed', referenceFilters.verbOnlyPending ? 'true' : 'false');
    }

    const empty = document.querySelector('[data-verb-empty]');
    if (empty) empty.hidden = shown > 0;

    const count = document.querySelector('[data-verb-count]');
    if (count) count.textContent = verbCountText(shown, VERBS.length);
  }

  function renderVerbs() {
    const levels = referenceLevels();
    const learnedCount = VERBS.filter((verb) => isVerbLearned(verb.id)).length;
    const percent = VERBS.length ? Math.round((learnedCount / VERBS.length) * 100) : 0;
    const shownNow = VERBS.filter(verbVisible).length;
    const levelButtons = ['all'].concat(levels).map((level) => {
      const count = level === 'all' ? VERBS.length : VERBS.filter((verb) => verb.level === level).length;
      const active = referenceFilters.verbLevel === level;
      return `
        <button class="filter-chip ${active ? 'is-active' : ''}" type="button"
                data-action="filter-verb-level" data-level="${escAttr(level)}" aria-pressed="${active ? 'true' : 'false'}">
          ${level === 'all' ? 'Todos' : esc(level)} <span class="filter-count">${count}</span>
        </button>`;
    }).join('');

    const cards = VERBS.map(renderVerbCard).join('');

    return `
      <section class="page reference-page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Biblioteca de verbos</p>
            <h1>Verbos esenciales A1–C1</h1>
            <p class="page-sub">${VERBS.length} verbos esenciales con base, pasado, participio, gerundio, significado y ejemplo. Escucha las cuatro formas, filtra por nivel, búscalos y marca los que ya reconozcas.</p>
          </div>
          <span class="header-chip">Aa ${VERBS.length} verbos</span>
        </header>

        <div class="verb-progress panel">
          <div class="verb-progress-copy">
            <strong data-verb-progress-label>${learnedCount} de ${VERBS.length} verbos aprendidos (${percent}%)</strong>
            <span>Marca los que ya reconozcas: se guardan en tu progreso y se exportan con tu copia JSON.</span>
          </div>
          <div class="progress-track" aria-hidden="true"><span data-verb-progress-bar style="--value:${percent}%"></span></div>
        </div>

        <div class="verb-toolbar">
          <div class="verb-search-field">
            <label class="sr-only" for="verbSearch">Buscar verbo, forma o significado</label>
            <input id="verbSearch" class="text-input" type="search" data-verb-search
                   placeholder="Buscar verbo, forma o significado… (go, went, ir…)"
                   value="${escAttr(referenceFilters.verbQuery)}" autocomplete="off" spellcheck="false">
          </div>
          <div class="reference-toolbar" role="group" aria-label="Filtrar verbos por nivel">${levelButtons}</div>
          <button class="filter-chip ${referenceFilters.verbOnlyPending ? 'is-active' : ''}" type="button"
                  data-action="toggle-verb-pending" aria-pressed="${referenceFilters.verbOnlyPending ? 'true' : 'false'}">
            ◌ Solo pendientes
          </button>
        </div>

        <p class="reference-result-count" data-verb-count aria-live="polite">${verbCountText(shownNow, VERBS.length)}</p>

        <div class="verb-grid" data-verb-list>${cards}</div>
        <div class="empty-state verb-empty" data-verb-empty ${shownNow ? 'hidden' : ''}>
          <span class="empty-state-icon" aria-hidden="true">🔎</span>
          <h2>No hay verbos con esos filtros</h2>
          <p>Prueba con otra forma verbal, cambia el nivel o vuelve a mostrar todos los verbos.</p>
          <button class="btn btn-secondary" type="button" data-action="clear-verb-filters">Limpiar filtros</button>
        </div>

        <div class="callout info reference-tip">
          <span class="callout-icon" aria-hidden="true">💡</span>
          <div>
            <strong>¿Cómo se organiza la lista?</strong>
            <p>Reúne los 450 verbos de la lista de verbos esenciales A1–C1 y 10 irregulares avanzados extra. Los regulares forman el pasado y el participio añadiendo <strong>-ed</strong> (work → worked → worked); el nivel de cada verbo es orientativo. Practícalos también en las lecciones de <a href="#/level/A2">A2</a> y <a href="#/level/B1">B1</a>.</p>
          </div>
        </div>
      </section>`;
  }

  function renderResources() {
    const meta = RESOURCES.meta || {};
    const total = RESOURCES.groups.reduce((sum, group) => sum + (group.items || []).length, 0);
    const groups = RESOURCES.groups.map((group) => {
      const items = (group.items || []).map((item) => {
        const tags = (item.tags || []).map((tag) => `<span class="resource-tag">${esc(tag)}</span>`).join('');
        return `
          <article class="resource-card">
            <div class="resource-card-top">
              <span class="pill pill-blue">${esc(item.level)}</span>
              <span class="resource-tags">${tags}</span>
            </div>
            <h3 class="resource-name">${esc(item.name)}</h3>
            <p class="resource-desc">${esc(item.description)}</p>
            <p class="resource-note">${esc(item.note)}</p>
            <a class="btn btn-secondary btn-sm resource-link" href="${escAttr(item.url)}" target="_blank" rel="noopener noreferrer">
              Abrir recurso <span aria-hidden="true">↗</span><span class="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </article>`;
      }).join('');

      return `
        <section class="section-block resource-group" aria-labelledby="resource-group-${escAttr(group.id)}">
          <div class="section-head">
            <div>
              <h2 id="resource-group-${escAttr(group.id)}"><span aria-hidden="true">${esc(group.icon || '◆')}</span> ${esc(group.title)}</h2>
              <p>${esc(group.description)}</p>
            </div>
            <span class="pill">${(group.items || []).length} recursos</span>
          </div>
          <div class="resource-grid">${items}</div>
        </section>`;
    }).join('');

    const sources = (RESOURCES.sources || []).map((source) => `
      <li><strong>${esc(source.name)}</strong><span>${esc(source.note)}</span></li>`).join('');

    return `
      <section class="page reference-page">
        <header class="page-head">
          <div>
            <p class="eyebrow">Biblioteca abierta</p>
            <h1>Recursos gratuitos</h1>
            <p class="page-sub">Cursos, gramáticas, listening, escritura y canales gratuitos para ampliar tu inglés. Se abren en pestañas nuevas y no necesitas registrarte para usar LoomEng.</p>
          </div>
          <span class="header-chip">↗ ${total} recursos</span>
        </header>

        <div class="callout info reference-tip">
          <span class="callout-icon" aria-hidden="true">🧭</span>
          <div>
            <strong>Cómo usar esta biblioteca</strong>
            <p>Elige un recurso y úsalo para ampliar el tema que estés estudiando: primero completa una lección de LoomEng, después escucha o lee algo real relacionado. Los enlaces externos son gratuitos en su mayor parte; algunos piden una cuenta gratuita para guardar progreso.</p>
          </div>
        </div>

        ${groups}

        <section class="section-block" aria-labelledby="sources-title">
          <div class="section-head">
            <div>
              <h2 id="sources-title">Fuentes y criterio de ampliación</h2>
              <p>Contenido propio de LoomEng, contrastado con referencias abiertas.</p>
            </div>
          </div>
          <div class="panel">
            <ul class="source-list">${sources}</ul>
            <p class="data-note">${esc(meta.note || '')} Última revisión de enlaces: ${esc(meta.updated || '')}. LoomEng es una herramienta independiente y no está afiliada a estas organizaciones.</p>
          </div>
        </section>
      </section>`;
  }

  /* -----------------------------------------------------------------------
     18c. Guía de canciones para aprender inglés
     ----------------------------------------------------------------------- */
  function songFamilyLabel(familyId) {
    const family = (SONGS.families || []).find((item) => item.id === familyId);
    return family ? family.label : 'Otras estructuras';
  }

  function songRowTone(row) {
    const firstLevel = (row.levels || [])[0] || 'A1';
    return toneForLevel(firstLevel);
  }

  function songMatchesQuery(row, query) {
    const terms = foldText(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return true;
    const haystack = foldText([
      row.levelLabel || '',
      (row.levels || []).join(' '),
      row.structure || '',
      songFamilyLabel(row.family),
      row.note || '',
      row.warning || '',
      row.levelSource || '',
      ...(row.songs || []).map((song) => [
        song.title, song.artist, song.focus, song.level, song.tag
      ].filter(Boolean).join(' '))
    ].join(' '));
    return terms.every((term) => haystack.includes(term));
  }

  function songRowVisible(row) {
    const filters = referenceFilters;
    if (!row) return false;
    if (filters.songLevel !== 'all' && !(row.levels || []).includes(filters.songLevel)) return false;
    if (filters.songStructure !== 'all' && row.id !== filters.songStructure) return false;
    return songMatchesQuery(row, filters.songQuery);
  }

  function songCountText(shown, total) {
    const filters = referenceFilters;
    if (filters.songLevel === 'all' && filters.songStructure === 'all' && !filters.songQuery.trim()) {
      return `Mostrando las ${total} selecciones del catálogo.`;
    }
    return `Mostrando ${shown} de ${total} selecciones.`;
  }

  function songStructureOptions() {
    const selected = referenceFilters.songStructure || 'all';
    const options = [
      `<option value="all"${selected === 'all' ? ' selected' : ''}>Todas las estructuras</option>`
    ];
    const used = new Set();
    (SONGS.families || []).forEach((family) => {
      const rows = SONGS.catalog.filter((row) => row.family === family.id);
      rows.forEach((row) => used.add(row.id));
      if (!rows.length) return;
      options.push(`<optgroup label="${escAttr(family.label)}">${rows.map((row) => (
        `<option value="${escAttr(row.id)}"${selected === row.id ? ' selected' : ''}>${esc(row.structure)}</option>`
      )).join('')}</optgroup>`);
    });
    const rest = SONGS.catalog.filter((row) => !used.has(row.id));
    if (rest.length) {
      options.push(`<optgroup label="Otras estructuras">${rest.map((row) => (
        `<option value="${escAttr(row.id)}"${selected === row.id ? ' selected' : ''}>${esc(row.structure)}</option>`
      )).join('')}</optgroup>`);
    }
    return options.join('');
  }

  function applySongFilters() {
    let shown = 0;
    $$('[data-song-card]').forEach((card) => {
      const row = songIndex.get(card.dataset.songId);
      const match = Boolean(row && songRowVisible(row));
      card.hidden = !match;
      if (match) shown += 1;
    });

    $$('[data-action="filter-song-level"]').forEach((button) => {
      const active = (button.dataset.level || 'all') === referenceFilters.songLevel;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const empty = document.querySelector('[data-song-empty]');
    if (empty) empty.hidden = shown > 0;

    const count = document.querySelector('[data-song-count]');
    if (count) count.textContent = songCountText(shown, SONGS.catalog.length);
  }

  function scrollToSongSection(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    const heading = target.matches('h2, h3') ? target : target.querySelector('h2, h3');
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  function renderSongs() {
    const meta = SONGS.meta || {};
    const intro = SONGS.intro || {};
    const corpus = SONGS.corpus || {};
    const total = SONGS.catalog.length;
    const paragraphs = (intro.paragraphs || []).map((text) => `<p>${esc(text)}</p>`).join('');

    const criteria = (SONGS.criteria || []).map((item) => `
      <article class="song-criterion">
        <span class="song-criterion-icon" aria-hidden="true">${esc(item.icon || '◆')}</span>
        <div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
        </div>
      </article>`).join('');

    const levelButtons = ['all'].concat(referenceLevels()).map((level) => {
      const count = level === 'all'
        ? total
        : SONGS.catalog.filter((row) => (row.levels || []).includes(level)).length;
      const active = referenceFilters.songLevel === level;
      return `
        <button class="filter-chip ${active ? 'is-active' : ''}" type="button"
                data-action="filter-song-level" data-level="${escAttr(level)}" aria-pressed="${active ? 'true' : 'false'}">
          ${level === 'all' ? 'Todos' : esc(level)} <span class="filter-count">${count}</span>
        </button>`;
    }).join('');

    const cards = SONGS.catalog.map((row) => {
      const tone = songRowTone(row);
      const songsHtml = (row.songs || []).map((song) => {
        const tags = [
          song.tag ? `<span class="song-tag song-tag-esl">${esc(song.tag)}</span>` : '',
          song.level ? `<span class="song-tag">${esc(song.level)}</span>` : ''
        ].filter(Boolean).join('');
        const metaRow = (tags || song.focus)
          ? `<div class="song-track-meta">${tags}${song.focus ? `<span class="song-focus"><span class="song-focus-label">Aporte:</span> ${esc(song.focus)}</span>` : ''}</div>`
          : '';
        return `
          <li class="song-track">
            <div class="song-track-head">
              <strong class="song-title" lang="en">${esc(song.title)}</strong>
              <span class="song-artist">${esc(song.artist || '')}</span>
            </div>
            ${metaRow}
          </li>`;
      }).join('');

      return `
        <article class="song-card tone-${escAttr(tone)}" data-song-card data-song-id="${escAttr(row.id)}" ${songRowVisible(row) ? '' : 'hidden'}>
          <header class="song-card-head">
            <div class="song-card-badges">
              <span class="level-badge tone-${escAttr(tone)}">${esc(row.levelLabel || '')}</span>
              <span class="song-family">${esc(songFamilyLabel(row.family))}</span>
            </div>
            ${row.levelSource ? `<span class="song-source">Nivel: ${esc(row.levelSource)}</span>` : ''}
          </header>
          <h3 class="song-structure">${esc(row.structure || '')}</h3>
          <ul class="song-tracks">${songsHtml}</ul>
          <p class="song-card-note">${esc(row.note || '')}</p>
          ${row.warning ? `
            <div class="callout song-card-warning">
              <span class="callout-icon" aria-hidden="true">⚠️</span>
              <div><strong>Antes de usarla</strong><p>${esc(row.warning)}</p></div>
            </div>` : ''}
        </article>`;
    }).join('');
    const shownNow = SONGS.catalog.filter(songRowVisible).length;

    const traps = (SONGS.traps || []).map((trap, index) => `
      <article class="trap-card">
        <div class="trap-card-head">
          <span class="trap-num" aria-hidden="true">${index + 1}</span>
          <h3>${esc(trap.title)}</h3>
        </div>
        <dl class="trap-patterns">
          <div>
            <dt>En la canción</dt>
            <dd lang="en">${esc(trap.inSong)}</dd>
          </div>
          <div>
            <dt>En inglés estándar</dt>
            <dd lang="en">${esc(trap.standard)}</dd>
          </div>
        </dl>
        <p class="trap-note">${esc(trap.note)}</p>
      </article>`).join('');

    const findings = (corpus.findings || []).map((item) => `
      <article class="finding-card">
        <span class="finding-icon" aria-hidden="true">${esc(item.icon || '◆')}</span>
        <div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
        </div>
      </article>`).join('');

    const genres = (corpus.genres || []).map((genre) => `
      <article class="genre-card">
        <h3>${esc(genre.name)}</h3>
        <p class="genre-traits">${esc(genre.traits)}</p>
        <p class="genre-line"><strong>Uso:</strong> ${esc(genre.use)}</p>
        <p class="genre-line genre-caution"><strong>Cuidado:</strong> ${esc(genre.caution)}</p>
      </article>`).join('');

    const method = SONGS.method || {};
    const steps = (method.steps || []).map((step) => `
      <li class="method-step">
        <span class="method-num" aria-hidden="true">${esc(step.n)}</span>
        <div class="method-copy">
          <div class="method-head">
            <h3>${esc(step.title)}</h3>
            <span class="pill">${esc(step.time || '')}</span>
          </div>
          <p>${esc(step.text || '')}</p>
          <p class="method-action"><strong>Acción:</strong> ${esc(step.action || '')}</p>
        </div>
      </li>`).join('');

    const tools = SONGS.tools || {};
    const toolRows = (tools.rows || []).map((tool) => {
      const external = !tool.internal;
      const linkAttrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const linkTail = external
        ? ' <span class="song-tool-ext" aria-hidden="true">↗</span><span class="sr-only"> (se abre en una pestaña nueva)</span>'
        : '';
      const url = tool.url || (external ? '#' : '#/flashcards');
      return `
        <tr>
          <th scope="row"><a class="song-tool-link" href="${escAttr(url)}"${linkAttrs}>${esc(tool.name)}${linkTail}</a></th>
          <td>${esc(tool.bestFor || '')}</td>
          <td>${esc(tool.fit || '')}</td>
          <td>${esc(tool.limit || '')}</td>
        </tr>`;
    }).join('');

    return `
      <section class="page reference-page songs-page">
        <header class="page-head">
          <div>
            <p class="eyebrow">${esc(intro.eyebrow || 'Música y gramática')}</p>
            <h1>${esc(meta.title || 'Canciones para aprender inglés')}</h1>
            <p class="page-sub">${esc(intro.lead || '')}</p>
          </div>
          <span class="header-chip">♪ ${total} estructuras · ${SONG_TOTAL} canciones</span>
        </header>

        <nav class="song-guide-nav" aria-label="Secciones de la guía de canciones">
          <span class="song-guide-nav-label">En esta guía</span>
          <button class="song-guide-link" type="button" data-action="scroll-song-section" data-target="songs-intro">Criterios</button>
          <button class="song-guide-link" type="button" data-action="scroll-song-section" data-target="songs-catalog">Catálogo</button>
          <button class="song-guide-link" type="button" data-action="scroll-song-section" data-target="songs-traps">Trampas</button>
          <button class="song-guide-link" type="button" data-action="scroll-song-section" data-target="songs-corpus">Corpus</button>
          <button class="song-guide-link" type="button" data-action="scroll-song-section" data-target="songs-method">Método</button>
          <button class="song-guide-link" type="button" data-action="scroll-song-section" data-target="songs-tools">Herramientas</button>
        </nav>

        <section class="song-section" id="songs-intro" aria-labelledby="songs-intro-title">
          <div class="song-section-head">
            <p class="song-kicker">01 · Punto de partida</p>
            <h2 class="song-section-title" id="songs-intro-title" tabindex="-1">Cómo leer esta guía</h2>
          </div>
          <div class="panel song-intro-panel">
            ${paragraphs}
            ${intro.promise ? `<p class="song-promise"><strong>Qué vas a encontrar.</strong> ${esc(intro.promise)}</p>` : ''}
            ${intro.ruleText ? `
              <div class="callout song-rule">
                <span class="callout-icon" aria-hidden="true">🎯</span>
                <div><strong>${esc(intro.ruleTitle || 'Regla de oro')}</strong><p>${esc(intro.ruleText)}</p></div>
              </div>` : ''}
          </div>
          <div class="song-subsection">
            <h3 class="song-subtitle">${esc(SONGS.criteriaTitle || 'Criterios de selección')}</h3>
            <p class="song-section-desc">${esc(SONGS.criteriaIntro || '')}</p>
            <div class="song-criteria-grid">${criteria}</div>
          </div>
        </section>

        <section class="song-section" id="songs-catalog" aria-labelledby="songs-catalog-title">
          <div class="section-head song-section-head">
            <div>
              <p class="song-kicker">02 · Catálogo</p>
              <h2 class="song-section-title" id="songs-catalog-title" tabindex="-1">${esc(SONGS.catalogTitle || 'Catálogo por estructura y nivel')}</h2>
              <p class="song-section-desc">${esc(SONGS.catalogDescription || '')}</p>
            </div>
            <span class="pill">${total} estructuras · ${SONG_TOTAL} canciones</span>
          </div>

          <div class="song-controls panel">
            <div class="song-control">
              <label class="field-label" for="songSearch">Buscar en el catálogo</label>
              <input id="songSearch" class="text-input" type="search" data-song-search
                     placeholder="Canción, artista, estructura…" value="${escAttr(referenceFilters.songQuery)}"
                     autocomplete="off" spellcheck="false">
            </div>
            <div class="song-control">
              <label class="field-label" for="songStructure">Estructura</label>
              <select id="songStructure" class="select" data-song-structure>${songStructureOptions()}</select>
            </div>
          </div>

          <div class="reference-toolbar song-level-toolbar" role="group" aria-label="Filtrar canciones por nivel">${levelButtons}</div>
          <p class="reference-result-count" data-song-count aria-live="polite">${songCountText(shownNow, total)}</p>

          <div class="song-grid" data-song-list>
            ${cards || '<div class="empty-state"><h3>Sin canciones cargadas</h3><p>Revisa src/data/songs.js.</p></div>'}
          </div>
          <div class="empty-state song-empty" data-song-empty ${shownNow ? 'hidden' : ''}>
            <span class="empty-state-icon" aria-hidden="true">🔎</span>
            <h3>No hay canciones con esos filtros</h3>
            <p>${esc(SONGS.catalogEmpty || 'Prueba con otro nivel, otra estructura o borra la búsqueda.')}</p>
            <button class="btn btn-secondary" type="button" data-action="clear-song-filters">Limpiar filtros</button>
          </div>

          <div class="callout info song-catalog-note">
            <span class="callout-icon" aria-hidden="true">ℹ️</span>
            <div>
              <strong>Cómo leer los niveles</strong>
              <p>${esc(meta.attribution || '')}</p>
            </div>
          </div>
        </section>

        <section class="song-section" id="songs-traps" aria-labelledby="songs-traps-title">
          <div class="section-head song-section-head">
            <div>
              <p class="song-kicker">03 · Trampas e interferencias</p>
              <h2 class="song-section-title" id="songs-traps-title" tabindex="-1">${esc(SONGS.trapsTitle || 'Trampas gramaticales frecuentes')}</h2>
              <p class="song-section-desc">${esc(SONGS.trapsDescription || '')}</p>
            </div>
            <span class="pill">${(SONGS.traps || []).length} claves</span>
          </div>
          <div class="trap-grid">${traps}</div>
        </section>

        <section class="song-section" id="songs-corpus" aria-labelledby="songs-corpus-title">
          <div class="section-head song-section-head">
            <div>
              <p class="song-kicker">04 · Evidencia</p>
              <h2 class="song-section-title" id="songs-corpus-title" tabindex="-1">${esc(corpus.title || 'Lo que muestran los estudios de corpus')}</h2>
              <p class="song-section-desc">${esc(corpus.intro || '')}</p>
            </div>
          </div>
          <div class="finding-grid">${findings}</div>
          <div class="song-subsection">
            <h3 class="song-subtitle">${esc(corpus.genresTitle || 'Tendencias por género o formato')}</h3>
            <div class="genre-grid">${genres}</div>
          </div>
          <p class="song-section-note">${esc(corpus.note || '')}</p>
        </section>

        <section class="song-section" id="songs-method" aria-labelledby="songs-method-title">
          <div class="section-head song-section-head">
            <div>
              <p class="song-kicker">05 · Método</p>
              <h2 class="song-section-title" id="songs-method-title" tabindex="-1">${esc(method.title || 'Método de estudio en seis pasos')}</h2>
              <p class="song-section-desc">${esc(method.intro || '')}</p>
            </div>
            <span class="pill">15–20 min</span>
          </div>
          <ol class="method-grid">${steps}</ol>
          ${method.note ? `
            <div class="callout info song-method-note">
              <span class="callout-icon" aria-hidden="true">💡</span>
              <div><strong>Adaptación por nivel</strong><p>${esc(method.note)}</p></div>
            </div>` : ''}
        </section>

        <section class="song-section" id="songs-tools" aria-labelledby="songs-tools-title">
          <div class="section-head song-section-head">
            <div>
              <p class="song-kicker">06 · Herramientas</p>
              <h2 class="song-section-title" id="songs-tools-title" tabindex="-1">${esc(tools.title || 'Herramientas digitales: panorama 2025–2026')}</h2>
              <p class="song-section-desc">${esc(tools.intro || '')}</p>
            </div>
            <span class="pill">${(tools.rows || []).length} herramientas</span>
          </div>
          <div class="table-wrap song-tools-wrap" tabindex="0" role="region" aria-label="Comparativa de herramientas digitales 2025–2026">
            <table class="song-tools-table">
              <caption class="sr-only">Comparativa de herramientas digitales para aprender inglés con canciones</caption>
              <thead>
                <tr>
                  <th scope="col">Herramienta</th>
                  <th scope="col">Para qué sirve</th>
                  <th scope="col">Encaje en el método</th>
                  <th scope="col">Límites y avisos</th>
                </tr>
              </thead>
              <tbody>${toolRows}</tbody>
            </table>
          </div>
          ${tools.note ? `
            <div class="callout info song-tools-note">
              <span class="callout-icon" aria-hidden="true">🧰</span>
              <div><strong>Cómo elegir sin acumular herramientas</strong><p>${esc(tools.note)}</p></div>
            </div>` : ''}
        </section>

        <section class="song-section song-notes" id="songs-notes" aria-labelledby="songs-notes-title">
          <div class="panel song-notes-panel">
            <p class="song-kicker">Cierre</p>
            <h2 class="song-section-title" id="songs-notes-title" tabindex="-1">${esc(SONGS.notesTitle || 'Fuentes, atribuciones y límites')}</h2>
            <ul class="song-notes-list">
              <li><strong>Recuentos.</strong> ${esc(meta.countNote || '')}</li>
              <li><strong>Derechos y escucha.</strong> ${esc(meta.copyrightNote || '')}</li>
              <li><strong>Evidencia.</strong> ${esc(corpus.note || '')}</li>
            </ul>
            <p class="song-notes-footer">Guía revisada en ${esc(String(meta.updated || 'diciembre de 2026').toLowerCase())}. Para seguir practicando, vuelve a <a href="#/tenses">Tiempos gramaticales</a>, <a href="#/verbs">Verbos esenciales</a> o <a href="#/resources">Recursos gratuitos</a>; guarda tus chunks en <a href="#/flashcards">Tarjetas de repaso</a>.</p>
          </div>
        </section>
      </section>`;
  }

  /* -----------------------------------------------------------------------
     19. Audio TTS y selección de voz
     ----------------------------------------------------------------------- */
  function getSpeechVoices() {
    if (!('speechSynthesis' in window)) return [];
    try {
      return window.speechSynthesis.getVoices()
        .filter((voice) => String(voice.lang || '').toLowerCase().startsWith('en'))
        .sort((a, b) => {
          const aUs = a.lang === 'en-US' ? 0 : 1;
          const bUs = b.lang === 'en-US' ? 0 : 1;
          if (aUs !== bUs) return aUs - bUs;
          const aGb = a.lang === 'en-GB' ? 0 : 1;
          const bGb = b.lang === 'en-GB' ? 0 : 1;
          if (aGb !== bGb) return aGb - bGb;
          return a.name.localeCompare(b.name);
        });
    } catch (error) {
      return [];
    }
  }

  function getSelectedVoice() {
    const voices = getSpeechVoices();
    if (!voices.length) return null;
    return voices.find((voice) => voice.voiceURI === state.voiceURI) || voices[0];
  }

  function updateAudioControls() {
    const voices = getSpeechVoices();
    const options = voices.map((voice) =>
      `<option value="${escAttr(voice.voiceURI)}">${esc(voice.name)} (${esc(voice.lang)})</option>`
    ).join('');

    $$('[data-voice-select]').forEach((select) => {
      select.innerHTML = `<option value="">Voz del sistema</option>${options}`;
      if (state.voiceURI && voices.some((voice) => voice.voiceURI === state.voiceURI)) {
        select.value = state.voiceURI;
      } else {
        select.value = '';
      }
    });

    $$('.rate-btn').forEach((button) => {
      const active = Number(button.dataset.rate) === Number(state.rate);
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function speak(text) {
    const phrase = String(text || '').trim();
    if (!phrase) return;

    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      showToast('Este navegador no ofrece síntesis de voz. Puedes leer la frase en voz alta.');
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      const voice = getSelectedVoice();
      if (voice) {
        utterance.voice = voice;
        utterance.lang = voice.lang || 'en-US';
      } else {
        utterance.lang = 'en-US';
      }
      utterance.rate = Number(state.rate) === 0.75 ? 0.75 : 1;
      utterance.pitch = 1;
      utterance.onerror = (event) => {
        if (event.error !== 'canceled' && event.error !== 'interrupted') {
          showToast('No se pudo reproducir el audio. Prueba otra voz o revisa el volumen.');
        }
      };
      window.speechSynthesis.speak(utterance);
    } catch (error) {
      showToast('No se pudo reproducir el audio en este navegador.');
    }
  }

  /* -----------------------------------------------------------------------
     20. Grabación de voz y shadowing
     ----------------------------------------------------------------------- */
  const SHADOW_MAX_DURATION = 15000;
  const SHADOW_MIME_CANDIDATES = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus'
  ];
  let activeShadow = null;
  let shadowRequestToken = 0;
  const shadowPlaybackUrls = new Map();

  function supportsShadowRecording() {
    return Boolean(
      typeof window.MediaRecorder === 'function' &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function'
    );
  }

  function shadowMimeType() {
    const Recorder = window.MediaRecorder;
    if (!Recorder || typeof Recorder.isTypeSupported !== 'function') return '';
    return SHADOW_MIME_CANDIDATES.find((type) => {
      try {
        return Recorder.isTypeSupported(type);
      } catch (error) {
        return false;
      }
    }) || '';
  }

  function stopShadowStream(stream) {
    if (!stream) return;
    try {
      stream.getTracks().forEach((track) => track.stop());
    } catch (error) {
      /* El stream ya puede estar cerrado. */
    }
  }

  function setShadowButton(button, mode, index) {
    if (!button) return;
    const number = Number.isFinite(Number(index)) ? Number(index) + 1 : 1;
    button.classList.remove('is-recording', 'is-requesting');
    button.setAttribute('aria-pressed', 'false');
    if (mode === 'requesting') {
      button.disabled = true;
      button.classList.add('is-requesting');
      button.textContent = 'Solicitando…';
      button.setAttribute('aria-label', `Solicitando permiso para usar el micrófono en la frase ${number}`);
    } else if (mode === 'recording') {
      button.disabled = false;
      button.classList.add('is-recording');
      button.textContent = '■ Detener';
      button.setAttribute('aria-pressed', 'true');
      button.setAttribute('aria-label', `Detener la grabación de la frase ${number}`);
    } else if (mode === 'again') {
      button.disabled = false;
      button.textContent = '● Grabar de nuevo';
      button.setAttribute('aria-label', `Volver a grabar tu voz para la frase ${number}`);
    } else if (mode === 'unsupported') {
      button.disabled = true;
      button.textContent = '● Grabar';
      button.setAttribute('aria-label', `Grabar tu voz para la frase ${number}: no disponible en este navegador`);
    } else {
      button.disabled = false;
      button.textContent = '● Grabar';
      button.setAttribute('aria-label', `Grabar tu voz para la frase ${number}`);
    }
  }

  function setShadowResult(card, title, message, kind) {
    const result = card ? $('[data-shadow-result]', card) : null;
    if (!result) return;
    result.className = `shadow-result is-visible${kind ? ` ${kind}` : ''}`;
    result.innerHTML = `<strong>${esc(title)}</strong><span>${esc(message)}</span>`;
  }

  function clearShadowResult(card) {
    const result = card ? $('[data-shadow-result]', card) : null;
    if (!result) return;
    result.className = 'shadow-result';
    result.textContent = '';
  }

  function openManualShadowFallback(card, focusInput = false) {
    if (!card) return;
    const details = $('.manual-fallback', card);
    if (details) details.open = true;
    if (focusInput) {
      const manual = $('[data-shadow-manual]', card);
      if (manual) manual.focus();
    }
  }

  function clearShadowPlayback(card) {
    if (!card) return;
    const existing = shadowPlaybackUrls.get(card);
    if (existing) {
      URL.revokeObjectURL(existing);
      shadowPlaybackUrls.delete(card);
    }
    const holder = $('[data-shadow-playback]', card);
    if (!holder) return;
    const audio = $('audio', holder);
    if (audio) {
      try {
        audio.pause();
      } catch (error) {
        /* El audio aún no se había reproducido. */
      }
    }
    holder.innerHTML = '';
  }

  function showShadowPlayback(card, index, blob) {
    const holder = card ? $('[data-shadow-playback]', card) : null;
    if (!holder) return;
    const url = URL.createObjectURL(blob);
    shadowPlaybackUrls.set(card, url);
    holder.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'shadow-playback-card';
    const label = document.createElement('span');
    label.className = 'shadow-playback-label';
    label.textContent = 'Tu grabación';
    const audio = document.createElement('audio');
    audio.className = 'shadow-audio';
    audio.controls = true;
    audio.preload = 'metadata';
    audio.src = url;
    audio.setAttribute('aria-label', `Escuchar tu grabación de la frase ${index + 1}`);
    wrapper.append(label, audio);
    holder.append(wrapper);
  }

  function shadowMicError(error) {
    const name = error && error.name ? String(error.name) : '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
      return {
        title: 'Permiso del micrófono denegado',
        message: 'El navegador no permitió usar el micrófono. Activa el permiso para este archivo o usa la comparación manual.'
      };
    }
    if (name === 'SecurityError') {
      return {
        title: 'Acceso al micrófono bloqueado',
        message: 'El navegador bloqueó el acceso al micrófono. Revisa el permiso para este archivo o usa la comparación manual.'
      };
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
      return {
        title: 'No se encontró un micrófono',
        message: 'Conecta un micrófono e inténtalo otra vez, o usa la comparación manual.'
      };
    }
    if (name === 'NotReadableError' || name === 'TrackStartError') {
      return {
        title: 'El micrófono está ocupado',
        message: 'Otra aplicación puede estar usándolo. Ciérrala e inténtalo de nuevo, o usa la comparación manual.'
      };
    }
    return {
      title: 'No se pudo iniciar la grabación',
      message: 'Inténtalo otra vez o usa la comparación manual para escribir lo que dijiste.'
    };
  }

  function stopActiveShadowRecording() {
    const active = activeShadow;
    shadowRequestToken += 1;
    if (!active) return;
    activeShadow = null;
    active.cancelled = true;
    clearTimeout(active.timer);
    active.timer = null;
    if (active.recorder) {
      active.recorder.ondataavailable = null;
      active.recorder.onerror = null;
      active.recorder.onstop = null;
      try {
        if (active.recorder.state !== 'inactive') active.recorder.stop();
      } catch (error) {
        /* La grabadora ya puede estar detenida. */
      }
    }
    stopShadowStream(active.stream);
    if (active.button && active.button.isConnected) {
      setShadowButton(active.button, 'idle', active.index);
    }
    if (active.card && active.card.isConnected) clearShadowResult(active.card);
  }

  function cleanupShadowAudio() {
    stopActiveShadowRecording();
    Array.from(shadowPlaybackUrls.keys()).forEach((card) => clearShadowPlayback(card));
    shadowPlaybackUrls.clear();
  }

  function finishShadowRecording(request) {
    if (!request || request.finished) return;
    request.finished = true;
    clearTimeout(request.timer);
    request.timer = null;
    stopShadowStream(request.stream);
    if (activeShadow === request) activeShadow = null;
    if (request.cancelled || !request.card || !request.card.isConnected) return;

    const { card, button, index } = request;
    if (request.recorderError || !request.chunks.length) {
      setShadowButton(button, 'idle', index);
      setShadowResult(
        card,
        'No se pudo guardar la grabación',
        'No se recibió audio. Comprueba que el micrófono no esté silenciado e inténtalo de nuevo, o usa la comparación manual.',
        'is-try'
      );
      openManualShadowFallback(card);
      return;
    }

    const blobType = (request.recorder && request.recorder.mimeType) ||
      request.mimeType ||
      (request.chunks[0] && request.chunks[0].type) ||
      '';
    const blob = new Blob(request.chunks, blobType ? { type: blobType } : undefined);
    if (!blob.size) {
      setShadowButton(button, 'idle', index);
      setShadowResult(
        card,
        'No se pudo guardar la grabación',
        'No se recibió audio. Comprueba que el micrófono no esté silenciado e inténtalo de nuevo, o usa la comparación manual.',
        'is-try'
      );
      openManualShadowFallback(card);
      return;
    }

    clearShadowPlayback(card);
    showShadowPlayback(card, index, blob);
    setShadowResult(
      card,
      'Grabación lista',
      'Escucha tu voz y compárala con la frase modelo. Puedes repetirla tantas veces como quieras.',
      ''
    );
    setShadowButton(button, 'again', index);
  }

  function stopShadowRecording(request = activeShadow) {
    if (!request || request !== activeShadow) return;
    if (request.status === 'stopping' || request.status === 'requesting') return;
    clearTimeout(request.timer);
    request.timer = null;
    request.status = 'stopping';
    if (request.button) {
      request.button.disabled = true;
      request.button.textContent = 'Guardando…';
    }
    const recorder = request.recorder;
    if (!recorder || recorder.state === 'inactive') {
      finishShadowRecording(request);
      return;
    }
    try {
      recorder.stop();
    } catch (error) {
      request.recorderError = error;
      finishShadowRecording(request);
    }
  }

  function startShadowing(index) {
    const lesson = getCurrentLesson();
    if (!lesson || !lesson.listening || !lesson.listening.shadow) return;
    const phrase = lesson.listening.shadow[index];
    if (!phrase) return;
    const card = document.querySelector(`[data-shadow-card="${index}"]`);
    if (!card) return;
    const button = $('[data-action="shadow-record"]', card);

    if (!supportsShadowRecording()) {
      setShadowButton(button, 'unsupported', index);
      showToast('Este navegador no permite grabar audio. Usa la comparación manual.');
      openManualShadowFallback(card, true);
      return;
    }

    if (activeShadow) {
      if (activeShadow.index === index && activeShadow.card === card) {
        if (activeShadow.status === 'recording') stopShadowRecording(activeShadow);
        return;
      }
      if (activeShadow.status === 'stopping' || activeShadow.status === 'requesting') return;
      showToast('Detén la grabación actual antes de grabar otra frase.');
      return;
    }

    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const request = {
      token: ++shadowRequestToken,
      status: 'requesting',
      index,
      card,
      button,
      stream: null,
      recorder: null,
      mimeType: '',
      chunks: [],
      timer: null,
      recorderError: null,
      finished: false,
      cancelled: false
    };
    activeShadow = request;
    setShadowButton(button, 'requesting', index);
    setShadowResult(card, 'Solicitando micrófono…', 'Acepta el permiso del navegador para empezar a grabar.', '');

    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      if (request.cancelled || activeShadow !== request || request.token !== shadowRequestToken || !card.isConnected) {
        stopShadowStream(stream);
        return;
      }
      request.stream = stream;
      let recorder = null;
      try {
        const Recorder = window.MediaRecorder;
        const mimeType = shadowMimeType();
        try {
          recorder = mimeType ? new Recorder(stream, { mimeType }) : new Recorder(stream);
        } catch (error) {
          recorder = new Recorder(stream);
        }
        request.mimeType = (recorder && recorder.mimeType) || mimeType || 'audio/webm';
        request.recorder = recorder;
        request.status = 'recording';
        request.chunks = [];
        clearShadowPlayback(card);
        recorder.ondataavailable = (event) => {
          if (event.data && event.data.size > 0) request.chunks.push(event.data);
        };
        recorder.onerror = (event) => {
          request.recorderError = (event && event.error) || new Error('MediaRecorder error');
        };
        recorder.onstop = () => finishShadowRecording(request);
        recorder.start();
      } catch (error) {
        if (recorder) {
          recorder.ondataavailable = null;
          recorder.onerror = null;
          recorder.onstop = null;
        }
        stopShadowStream(stream);
        if (activeShadow === request) activeShadow = null;
        if (card.isConnected) {
          setShadowButton(button, 'idle', index);
          setShadowResult(
            card,
            'No se pudo iniciar la grabación',
            'Comprueba que el micrófono esté disponible e inténtalo de nuevo, o usa la comparación manual.',
            'is-try'
          );
          openManualShadowFallback(card);
        }
        return;
      }
      setShadowButton(button, 'recording', index);
      setShadowResult(
        card,
        'Grabando…',
        'Di la frase en voz alta. Pulsa “Detener” al terminar (máximo 15 segundos).',
        ''
      );
      request.timer = setTimeout(() => stopShadowRecording(request), SHADOW_MAX_DURATION);
    }).catch((error) => {
      if (activeShadow !== request) return;
      activeShadow = null;
      if (request.token !== shadowRequestToken || !card.isConnected) return;
      setShadowButton(button, 'idle', index);
      const info = shadowMicError(error);
      setShadowResult(card, info.title, info.message, 'is-try');
      openManualShadowFallback(card);
    });
  }

  function speechSimilarity(target, said) {
    const clean = (value) => foldText(value)
      .replace(/[^a-z0-9'\s]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
    const targetWords = clean(target);
    const saidWords = clean(said);
    if (!targetWords.length) return 0;
    const used = new Array(saidWords.length).fill(false);
    let matches = 0;
    targetWords.forEach((word) => {
      const index = saidWords.findIndex((candidate, candidateIndex) => !used[candidateIndex] && candidate === word);
      if (index !== -1) {
        used[index] = true;
        matches += 1;
      }
    });
    return Math.round((matches / targetWords.length) * 100);
  }

  function displayShadowResult(card, transcript, score) {
    if (!card) return;
    const result = $('[data-shadow-result]', card);
    if (!result) return;
    let kind = 'is-try';
    let title = 'Sigue practicando';
    if (score >= 80) {
      kind = 'is-good';
      title = '¡Muy bien!';
    } else if (score >= 50) {
      kind = 'is-close';
      title = 'Vas cerca';
    }
    result.className = `shadow-result is-visible ${kind}`;
    result.innerHTML = `
      <strong>${esc(title)} · ${score}% de coincidencia</strong>
      <span>Escuché: “${esc(transcript || '—')}”</span>`;
  }

  function manualShadowCheck(index) {
    const lesson = getCurrentLesson();
    if (!lesson || !lesson.listening || !lesson.listening.shadow) return;
    const phrase = lesson.listening.shadow[index];
    const card = document.querySelector(`[data-shadow-card="${index}"]`);
    if (!phrase || !card) return;
    const input = $('[data-shadow-manual]', card);
    const said = input ? input.value.trim() : '';
    if (!said) {
      showToast('Escribe en inglés lo que has dicho para comparar.');
      if (input) input.focus();
      return;
    }
    const score = speechSimilarity(phrase.en, said);
    displayShadowResult(card, said, score);
    announce(`Coincidencia del ${score} por ciento.`);
  }

  /* -----------------------------------------------------------------------
     21. Buscador instantáneo
     ----------------------------------------------------------------------- */
  let searchEntries = [];
  let searchResults = [];
  let searchActiveIndex = -1;

  function buildSearchIndex() {
    const lessonEntries = allLessons.map((lesson) => {
      const vocabText = (lesson.vocab || []).map((item) => `${item.en} ${item.es} ${item.say || ''}`).join(' ');
      const exampleText = ((lesson.rule && lesson.rule.examples) || []).map((item) => `${item.en} ${item.es}`).join(' ');
      const rulePoints = ((lesson.rule && lesson.rule.points) || []).map((item) => `${item.title} ${item.body}`).join(' ');
      const ruleText = [lesson.rule && lesson.rule.intro, rulePoints, lesson.rule && lesson.rule.warning].join(' ');
      const listeningText = [lesson.listening && lesson.listening.tip]
        .concat(((lesson.listening && lesson.listening.phrases) || []).map((item) => `${item.en} ${item.es}`))
        .join(' ');
      const writingText = [lesson.writing && lesson.writing.prompt]
        .concat((lesson.writing && lesson.writing.checklist) || [])
        .join(' ');
      const exerciseText = (lesson.exercises || []).map((item) => item.prompt).join(' ');
      const goalText = (lesson.goals || []).join(' ');
      const haystack = foldText([
        lesson._levelId,
        lesson._levelLabel,
        lesson._moduleTitle,
        lesson.title,
        lesson.subtitle,
        goalText,
        ruleText,
        vocabText,
        exampleText,
        listeningText,
        writingText,
        exerciseText
      ].join(' '));
      const resultLevel = levelIndex.get(lesson._levelId);
      return {
        kind: 'lesson',
        kindLabel: 'Lección',
        lesson,
        title: lesson.title,
        meta: `${lesson._moduleTitle} · ${lesson.subtitle}`,
        badge: lesson._levelId,
        tone: resultLevel ? levelTone(resultLevel) : 'blue',
        symbol: false,
        hash: `#/lesson/${encodeURIComponent(lesson.id)}/rule`,
        levelId: lesson._levelId,
        verbBase: null,
        haystack,
        titleFold: foldText(lesson.title),
        levelFold: foldText(lesson._levelId)
      };
    });

    const pageEntries = [
      {
        kind: 'page',
        kindLabel: 'Sección',
        title: 'Tiempos gramaticales',
        meta: `Biblioteca de gramática · ${TENSES.length} tiempos con fórmula, usos y audio`,
        badge: '◷',
        tone: 'blue',
        symbol: true,
        hash: '#/tenses',
        levelId: null,
        verbBase: null,
        haystack: foldText('tiempos gramaticales tiempos verbales gramatica tenses present simple present continuous past simple present perfect biblioteca'),
        titleFold: foldText('tiempos gramaticales'),
        levelFold: ''
      },
      {
        kind: 'page',
        kindLabel: 'Sección',
        title: 'Verbos esenciales A1–C1',
        meta: `Biblioteca de verbos · ${VERBS.length} verbos con base, pasado, participio, gerundio y audio`,
        badge: 'Aa',
        tone: 'purple',
        symbol: true,
        hash: '#/verbs',
        levelId: null,
        verbBase: null,
        haystack: foldText(`lista de verbos verbos esenciales verbos irregulares verbos regulares irregular verbs verbos frecuentes biblioteca 450 ${VERBS.length}`),
        titleFold: foldText('verbos esenciales verbos irregulares'),
        levelFold: ''
      },
      {
        kind: 'page',
        kindLabel: 'Sección',
        title: 'Canciones para aprender inglés',
        meta: `Guía musical · ${SONGS.catalog.length} estructuras y ${SONG_TOTAL} canciones por nivel`,
        badge: '♪',
        tone: 'amber',
        symbol: true,
        hash: '#/songs',
        levelId: null,
        verbBase: null,
        haystack: foldText('canciones para aprender ingles canciones en ingles musica songs lyrics letras gramatica guia por nivel y estructura trampas corpus metodo herramientas digitales 2025 2026'),
        titleFold: foldText('canciones para aprender ingles canciones en ingles musica'),
        levelFold: ''
      },
      {
        kind: 'page',
        kindLabel: 'Sección',
        title: 'Recursos gratuitos',
        meta: 'Biblioteca abierta · cursos, gramática, listening, escritura y redes gratuitas',
        badge: '↗',
        tone: 'amber',
        symbol: true,
        hash: '#/resources',
        levelId: null,
        verbBase: null,
        haystack: foldText('recursos gratuitos referencias resources bbc learning english british council cambridge perfect english grammar woodward test english elllo youglish voa write improve youtube instagram tiktok biblioteca'),
        titleFold: foldText('recursos gratuitos'),
        levelFold: ''
      }
    ];

    const tenseEntries = TENSES.map((tense) => {
      const haystack = foldText([
        tense.level,
        tense.name,
        tense.nameEs,
        tense.formula,
        tense.use,
        (tense.uses || []).join(' '),
        (tense.forms || []).map((form) => `${form.label} ${form.pattern}`).join(' '),
        (tense.examples || []).map((item) => `${item.en} ${item.es}`).join(' '),
        (tense.signals || []).join(' '),
        tense.mistake
      ].join(' '));
      return {
        kind: 'tense',
        kindLabel: 'Tiempo',
        title: tense.name,
        meta: `Tiempo gramatical · ${tense.nameEs} · ${tense.use}`,
        badge: tense.level,
        tone: toneForLevel(tense.level),
        symbol: false,
        hash: '#/tenses',
        levelId: tense.level,
        verbBase: null,
        haystack,
        titleFold: foldText(`${tense.name} ${tense.nameEs}`),
        levelFold: foldText(tense.level)
      };
    });

    const verbEntries = VERBS.map((verb) => {
      const haystack = foldText([
        verb.base,
        verb.past,
        verb.participle,
        verb.gerund,
        verb.es,
        verb.example,
        verb.exampleEs,
        verb.level
      ].join(' '));
      return {
        kind: 'verb',
        kindLabel: 'Verbo',
        title: `${verb.base} · ${verb.past} · ${verb.participle}`,
        meta: `Verbo · ${verb.es} · ${verb.example}`,
        badge: verb.level,
        tone: toneForLevel(verb.level),
        symbol: false,
        hash: '#/verbs',
        levelId: verb.level,
        verbBase: verb.base,
        haystack,
        titleFold: foldText(`${verb.base} ${verb.past} ${verb.participle}`),
        levelFold: foldText(verb.level)
      };
    });

    const resourceEntries = [];
    RESOURCES.groups.forEach((group) => {
      (group.items || []).forEach((item) => {
        const haystack = foldText([
          item.name,
          item.description,
          item.level,
          (item.tags || []).join(' '),
          item.note,
          group.title
        ].join(' '));
        resourceEntries.push({
          kind: 'resource',
          kindLabel: 'Recurso',
          title: item.name,
          meta: `Recurso gratuito · ${item.description}`,
          badge: '↗',
          tone: 'amber',
          symbol: true,
          hash: '#/resources',
          levelId: null,
          verbBase: null,
          haystack,
          titleFold: foldText(item.name),
          levelFold: foldText(item.level)
        });
      });
    });

    const songEntries = [];
    SONGS.catalog.forEach((row) => {
      (row.songs || []).forEach((song) => {
        const haystack = foldText([
          row.levelLabel,
          (row.levels || []).join(' '),
          row.structure,
          songFamilyLabel(row.family),
          song.title,
          song.artist,
          song.focus,
          song.level,
          song.tag,
          'cancion canción cancion en ingles canción en inglés song songs música musica lyrics letra'
        ].join(' '));
        songEntries.push({
          kind: 'song',
          kindLabel: 'Canción',
          title: `${song.title} — ${song.artist || ''}`,
          meta: `Canción · ${row.levelLabel} · ${row.structure}`,
          badge: '♪',
          tone: songRowTone(row),
          symbol: true,
          hash: '#/songs',
          levelId: (row.levels || [])[0] || null,
          verbBase: null,
          haystack,
          titleFold: foldText(`${song.title} ${song.artist || ''} ${row.structure} ${song.focus || ''}`),
          levelFold: foldText((row.levels || []).join(' '))
        });
      });
    });

    searchEntries = lessonEntries.concat(pageEntries, tenseEntries, verbEntries, resourceEntries, songEntries);
  }

  function searchCurriculum(query) {
    const terms = foldText(query).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    const scored = searchEntries
      .map((entry, order) => {
        let score = 0;
        terms.forEach((term) => {
          if (!entry.haystack.includes(term)) score -= 1000;
          if (entry.titleFold.includes(term)) score += 8;
          if (entry.levelFold === term) score += 10;
          if (entry.haystack.includes(term)) score += 1;
        });
        return { entry, score, order };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || a.order - b.order);

    const limits = { lesson: 6, page: 1, tense: 3, verb: 3, resource: 2, song: 3 };
    const counts = {};
    const picked = [];
    for (const item of scored) {
      const kind = item.entry.kind;
      const limit = limits[kind] === undefined ? 2 : limits[kind];
      if ((counts[kind] || 0) >= limit) continue;
      counts[kind] = (counts[kind] || 0) + 1;
      picked.push(item.entry);
      if (picked.length >= 10) break;
    }
    return picked;
  }

  function renderSearchResults(query) {
    const results = searchCurriculum(query);
    searchResults = results;
    const host = document.getElementById('searchResults');
    const input = document.getElementById('globalSearch');
    if (!host || !input) return;

    searchActiveIndex = -1;
    if (!query.trim()) {
      searchResults = [];
      host.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      host.innerHTML = '';
      return;
    }

    if (!results.length) {
      host.innerHTML = '<div class="search-empty">No encontramos coincidencias. Prueba con “past simple”, “Hotel California”, “verbos esenciales” o “A2”.</div>';
    } else {
      host.innerHTML = results.map((entry, index) => `
        <button class="search-result" type="button" role="option" id="search-option-${index}"
                data-action="open-search-result" data-result-index="${index}">
          <span class="search-result-top">
            <span class="level-badge tone-${escAttr(entry.tone)} ${entry.symbol ? 'is-symbol' : ''}">${esc(entry.badge)}</span>
            <span class="search-result-title">${esc(entry.title)}</span>
            <span class="search-result-kind">${esc(entry.kindLabel)}</span>
          </span>
          <span class="search-result-meta">${esc(entry.meta)}</span>
        </button>`).join('');
    }

    host.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function closeSearchResults() {
    const host = document.getElementById('searchResults');
    const input = document.getElementById('globalSearch');
    if (host) {
      host.hidden = true;
      host.innerHTML = '';
    }
    if (input) {
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
    }
    searchActiveIndex = -1;
  }

  function setSearchActive(index) {
    const host = document.getElementById('searchResults');
    const input = document.getElementById('globalSearch');
    if (!host || !input) return;
    const options = $$('.search-result', host);
    if (!options.length) return;
    searchActiveIndex = (index + options.length) % options.length;
    options.forEach((option, optionIndex) => {
      option.classList.toggle('is-active', optionIndex === searchActiveIndex);
    });
    input.setAttribute('aria-activedescendant', `search-option-${searchActiveIndex}`);
    options[searchActiveIndex].scrollIntoView({ block: 'nearest' });
  }

  function openSearchResult(index) {
    const entry = searchResults[Number(index)];
    if (!entry) return;
    closeSearchResults();
    const input = document.getElementById('globalSearch');
    if (input) {
      input.value = '';
      input.blur();
    }

    if (entry.kind === 'tense') {
      referenceFilters.tenseLevel = entry.levelId || 'all';
    } else if (entry.kind === 'verb') {
      referenceFilters.verbQuery = entry.verbBase || '';
      referenceFilters.verbLevel = 'all';
      referenceFilters.verbOnlyPending = false;
    } else if (entry.kind === 'song') {
      referenceFilters.songQuery = '';
      referenceFilters.songLevel = 'all';
      referenceFilters.songStructure = 'all';
    } else if (entry.kind === 'page') {
      if (entry.hash === '#/tenses') referenceFilters.tenseLevel = 'all';
      if (entry.hash === '#/verbs') {
        referenceFilters.verbQuery = '';
        referenceFilters.verbLevel = 'all';
        referenceFilters.verbOnlyPending = false;
      }
      if (entry.hash === '#/songs') {
        referenceFilters.songQuery = '';
        referenceFilters.songLevel = 'all';
        referenceFilters.songStructure = 'all';
      }
    }

    navigate(entry.hash);
  }

  /* -----------------------------------------------------------------------
     22. Acciones de vocabulario y ejercicios
     ----------------------------------------------------------------------- */
  function toggleSavedVocab(lessonId, index) {
    const lesson = lessonIndex.get(lessonId);
    const vocab = lesson && lesson.vocab ? lesson.vocab[index] : null;
    if (!lesson || !vocab) return;

    const id = `${lesson.id}::${index}`;
    const existing = state.savedVocab.findIndex((item) => item.id === id);
    if (existing >= 0) {
      state.savedVocab.splice(existing, 1);
      showToast('Tarjeta eliminada de tu repaso.');
    } else {
      state.savedVocab.push({
        id,
        lessonId: lesson.id,
        en: vocab.en,
        ipa: vocab.ipa,
        say: vocab.say,
        es: vocab.es,
        example: vocab.example,
        exampleEs: vocab.exampleEs,
        savedAt: Date.now()
      });
      showToast('Palabra guardada en Tarjetas de repaso.');
    }
    touchStreak();
    saveState();
    renderCurrentRoute({ preserveScroll: true });
    renderSidebar();
  }

  function saveAllVocab(lessonId) {
    const lesson = lessonIndex.get(lessonId);
    if (!lesson || !lesson.vocab) return;
    let added = 0;
    lesson.vocab.forEach((vocab, index) => {
      const id = `${lesson.id}::${index}`;
      if (state.savedVocab.some((item) => item.id === id)) return;
      state.savedVocab.push({
        id,
        lessonId: lesson.id,
        en: vocab.en,
        ipa: vocab.ipa,
        say: vocab.say,
        es: vocab.es,
        example: vocab.example,
        exampleEs: vocab.exampleEs,
        savedAt: Date.now()
      });
      added += 1;
    });
    if (!added) {
      showToast('Todas las palabras de esta lección ya están guardadas.');
      return;
    }
    touchStreak();
    saveState();
    renderCurrentRoute({ preserveScroll: true });
    renderSidebar();
    showToast(`${added} ${added === 1 ? 'palabra guardada' : 'palabras guardadas'} en Tarjetas.`);
  }

  function focusNextPracticeControl() {
    setTimeout(() => {
      const target = document.querySelector(
        '#practiceRoot [data-action="next-exercise"], #practiceRoot .choice-btn:not(:disabled), #fillInput, #practiceRoot .token-btn:not(:disabled)'
      );
      if (target) target.focus({ preventScroll: true });
    }, 40);
  }

  function handleChoice(optionIndex) {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const session = ensurePractice(lesson);
    const exercise = (lesson.exercises || [])[session.index];
    if (!exercise || exercise.type !== 'choice' || session.solved[session.index]) return;

    const correct = optionIndex === exercise.answer;
    session.attempts[session.index] = (session.attempts[session.index] || 0) + 1;
    session.feedback = {
      correct,
      option: optionIndex,
      explanation: exercise.explanation
    };
    if (correct) session.solved[session.index] = true;

    renderPracticeRoot(lesson);
    announce(correct ? `Correcto. ${exercise.explanation}` : `Todavía no. ${exercise.explanation}`);
    if (correct) focusNextPracticeControl();
  }

  function handleFillCheck() {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const session = ensurePractice(lesson);
    const exercise = (lesson.exercises || [])[session.index];
    if (!exercise || exercise.type !== 'fill' || session.solved[session.index]) return;

    const input = document.getElementById('fillInput');
    const value = input ? input.value : session.input;
    session.input = value;
    if (!String(value || '').trim()) {
      showToast('Escribe una respuesta antes de comprobar.');
      if (input) input.focus();
      return;
    }

    const correct = (exercise.answers || []).some((answer) => normalizeAnswer(answer) === normalizeAnswer(value));
    session.attempts[session.index] = (session.attempts[session.index] || 0) + 1;
    session.feedback = {
      correct,
      explanation: exercise.explanation
    };
    if (correct) session.solved[session.index] = true;

    renderPracticeRoot(lesson);
    announce(correct ? `Correcto. ${exercise.explanation}` : `Todavía no. ${exercise.explanation}`);
    if (correct) focusNextPracticeControl();
  }

  function handleBuildCheck() {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const session = ensurePractice(lesson);
    const exercise = (lesson.exercises || [])[session.index];
    if (!exercise || exercise.type !== 'build' || session.solved[session.index]) return;

    if (!session.selected.length) {
      showToast('Toca al menos una ficha para construir la oración.');
      return;
    }

    const attempt = session.selected.map((tokenIndex) => exercise.tokens[tokenIndex]).join(' ');
    const target = (exercise.answer || []).join(' ');
    const correct = normalizeAnswer(attempt) === normalizeAnswer(target);
    session.attempts[session.index] = (session.attempts[session.index] || 0) + 1;
    session.feedback = {
      correct,
      explanation: exercise.explanation
    };
    if (correct) session.solved[session.index] = true;

    renderPracticeRoot(lesson);
    announce(correct ? `Correcto. ${exercise.explanation}` : `Todavía no. ${exercise.explanation}`);
    if (correct) focusNextPracticeControl();
  }

  function handleAddToken(tokenIndex) {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const session = ensurePractice(lesson);
    const exercise = (lesson.exercises || [])[session.index];
    if (!exercise || exercise.type !== 'build' || session.solved[session.index]) return;
    if (session.selected.includes(tokenIndex)) return;
    session.selected.push(tokenIndex);
    session.feedback = null;
    renderPracticeRoot(lesson);
  }

  function handleRemoveToken(tokenIndex) {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const session = ensurePractice(lesson);
    if (session.solved[session.index]) return;
    session.selected = session.selected.filter((index) => index !== tokenIndex);
    session.feedback = null;
    renderPracticeRoot(lesson);
  }

  function handleResetBuild() {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const session = ensurePractice(lesson);
    if (session.solved[session.index]) return;
    session.selected = [];
    session.feedback = null;
    renderPracticeRoot(lesson);
  }

  function handleNextExercise() {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    const session = ensurePractice(lesson);
    const exercises = lesson.exercises || [];
    if (!session.solved[session.index]) return;

    if (session.index >= exercises.length - 1) {
      session.finished = true;
      markStep(lesson.id, 'practice');
      renderPracticeRoot(lesson);
      announce('Práctica completada. Puedes pasar a la escritura.');
    } else {
      session.index += 1;
      session.feedback = null;
      session.input = '';
      session.selected = [];
      renderPracticeRoot(lesson);
      focusNextPracticeControl();
    }
  }

  function restartPractice() {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    practice = {
      lessonId: lesson.id,
      index: 0,
      solved: {},
      attempts: {},
      feedback: null,
      input: '',
      selected: [],
      finished: false
    };
    renderPracticeRoot(lesson);
    focusNextPracticeControl();
    announce('Práctica reiniciada.');
  }

  /* -----------------------------------------------------------------------
     23. Escritura
     ----------------------------------------------------------------------- */
  let writingSaveTimer = null;

  function updateWritingCounter(textarea) {
    const lesson = lessonIndex.get(textarea.dataset.writingLesson);
    if (!lesson) return;
    const words = countWords(textarea.value);
    const minWords = Number(lesson.writing && lesson.writing.minWords) || 20;
    const counter = document.querySelector('[data-word-count]');
    if (counter) {
      counter.textContent = `${words} / ${minWords} palabras`;
      counter.classList.toggle('is-ready', words >= minWords);
    }
    const draft = getWritingDraft(lesson);
    draft.text = textarea.value;
    draft.updatedAt = Date.now();
    clearTimeout(writingSaveTimer);
    writingSaveTimer = setTimeout(saveState, 250);
  }

  function handleSaveWriting(lessonId) {
    const lesson = lessonIndex.get(lessonId);
    if (!lesson) return;
    const textarea = document.getElementById('writingText');
    const text = textarea ? textarea.value : '';
    const draft = getWritingDraft(lesson);
    draft.text = text;
    draft.checks = $$('[data-check-index]').map((box) => box.checked);
    draft.savedAt = Date.now();
    draft.updatedAt = draft.savedAt;

    const words = countWords(text);
    const minWords = Number(lesson.writing && lesson.writing.minWords) || 20;
    const complete = words >= minWords;

    if (complete) {
      markStep(lessonId, 'writing');
      showToast('Escritura guardada y paso completado.');
    } else {
      saveState();
      showToast(`Borrador guardado. Añade ${minWords - words} palabra${minWords - words === 1 ? '' : 's'} más para completar el paso.`);
    }
    renderCurrentRoute({ preserveScroll: true });
  }

  /* -----------------------------------------------------------------------
     24. Tarjetas: acciones
     ----------------------------------------------------------------------- */
  function flipFlashcard() {
    const card = document.querySelector('[data-flash-card]');
    if (!card) return;
    flashState.flipped = !flashState.flipped;
    card.classList.toggle('is-flipped', flashState.flipped);
    card.setAttribute('aria-pressed', flashState.flipped ? 'true' : 'false');
    announce(flashState.flipped ? 'Mostrando el significado.' : 'Mostrando la palabra en inglés.');
  }

  function flashNext() {
    if (!state.savedVocab.length) return;
    flashState.index = (flashState.index + 1) % state.savedVocab.length;
    flashState.flipped = false;
    renderCurrentRoute({ preserveScroll: true });
  }

  function flashPrev() {
    if (!state.savedVocab.length) return;
    flashState.index = (flashState.index - 1 + state.savedVocab.length) % state.savedVocab.length;
    flashState.flipped = false;
    renderCurrentRoute({ preserveScroll: true });
  }

  function flashShuffle() {
    if (state.savedVocab.length < 2) return;
    let nextIndex = flashState.index;
    while (nextIndex === flashState.index) {
      nextIndex = Math.floor(Math.random() * state.savedVocab.length);
    }
    flashState.index = nextIndex;
    flashState.flipped = false;
    renderCurrentRoute({ preserveScroll: true });
  }

  function removeCurrentFlashcard() {
    if (!state.savedVocab.length) return;
    state.savedVocab.splice(flashState.index, 1);
    if (flashState.index >= state.savedVocab.length) flashState.index = 0;
    flashState.flipped = false;
    saveState();
    renderCurrentRoute({ preserveScroll: true });
    renderSidebar();
    showToast('Tarjeta eliminada.');
  }

  /* -----------------------------------------------------------------------
     25. Tema, enfoque y navegación
     ----------------------------------------------------------------------- */
  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  }

  function toggleFocus() {
    state.focus = !state.focus;
    applyFocus();
    if (state.focus) closeSidebar();
    saveState();
    showToast(state.focus ? 'Modo Enfoque activado.' : 'Modo Enfoque desactivado.');
  }

  function goToStep(stepId) {
    const lesson = getCurrentLesson();
    if (!lesson) return;
    navigate(`#/lesson/${encodeURIComponent(lesson.id)}/${stepId}`);
  }

  /* -----------------------------------------------------------------------
     26. Eventos
     ----------------------------------------------------------------------- */
  function handleDocumentClick(event) {
    const skipLink = event.target.closest('.skip-link');
    if (skipLink) {
      event.preventDefault();
      const main = document.getElementById('main-content');
      if (main) {
        main.focus({ preventScroll: true });
        main.scrollIntoView({ block: 'start' });
      }
      return;
    }

    const rateButton = event.target.closest('[data-rate]');
    if (rateButton) {
      const rate = Number(rateButton.dataset.rate) === 0.75 ? 0.75 : 1;
      state.rate = rate;
      saveState();
      updateAudioControls();
      showToast(`Velocidad ${rate === 1 ? 'normal (1.0x)' : 'pausada (0.75x)'}.`);
    }

    const actionElement = event.target.closest('[data-action]');
    if (actionElement) {
      const action = actionElement.dataset.action;

      switch (action) {
        case 'speak':
          speak(actionElement.dataset.speak);
          break;
        case 'go-step':
          goToStep(actionElement.dataset.step);
          break;
        case 'mark-step':
          if (getCurrentLesson()) markStep(getCurrentLesson().id, actionElement.dataset.step);
          break;
        case 'toggle-vocab':
          toggleSavedVocab(actionElement.dataset.lessonId, Number(actionElement.dataset.vocabIndex));
          break;
        case 'save-all-vocab':
          saveAllVocab(actionElement.dataset.lessonId);
          break;
        case 'shadow-record':
          startShadowing(Number(actionElement.dataset.shadowIndex));
          break;
        case 'manual-shadow':
          manualShadowCheck(Number(actionElement.dataset.shadowIndex));
          break;
        case 'choice':
          handleChoice(Number(actionElement.dataset.optionIndex));
          break;
        case 'check-fill':
          handleFillCheck();
          break;
        case 'check-build':
          handleBuildCheck();
          break;
        case 'add-token':
          handleAddToken(Number(actionElement.dataset.tokenIndex));
          break;
        case 'remove-token':
          handleRemoveToken(Number(actionElement.dataset.tokenIndex));
          break;
        case 'reset-build':
          handleResetBuild();
          break;
        case 'next-exercise':
          handleNextExercise();
          break;
        case 'restart-practice':
          restartPractice();
          break;
        case 'save-writing':
          handleSaveWriting(actionElement.dataset.lessonId);
          break;
        case 'flip-card':
          flipFlashcard();
          break;
        case 'flash-next':
          flashNext();
          break;
        case 'flash-prev':
          flashPrev();
          break;
        case 'flash-shuffle':
          flashShuffle();
          break;
        case 'flash-remove':
          removeCurrentFlashcard();
          break;
        case 'export-progress':
          exportProgress();
          break;
        case 'import-progress': {
          const input = document.querySelector('[data-import-file]');
          if (input) input.click();
          break;
        }
        case 'reset-progress':
          resetProgress();
          break;
        case 'open-search-result':
          openSearchResult(actionElement.dataset.resultIndex);
          break;
        case 'filter-tense-level':
          referenceFilters.tenseLevel = actionElement.dataset.level || 'all';
          applyTenseFilters();
          break;
        case 'filter-verb-level':
          referenceFilters.verbLevel = actionElement.dataset.level || 'all';
          applyVerbFilters();
          break;
        case 'toggle-verb-pending':
          referenceFilters.verbOnlyPending = !referenceFilters.verbOnlyPending;
          applyVerbFilters();
          break;
        case 'toggle-verb-learned': {
          const verbId = actionElement.dataset.verbId;
          const verb = verbIndex.get(verbId);
          if (!verb) break;
          const learnedIndex = state.learnedVerbs.indexOf(verbId);
          const nowLearned = learnedIndex < 0;
          if (nowLearned) state.learnedVerbs.push(verbId);
          else state.learnedVerbs.splice(learnedIndex, 1);
          saveState();
          actionElement.classList.toggle('is-saved', nowLearned);
          actionElement.setAttribute('aria-pressed', nowLearned ? 'true' : 'false');
          actionElement.textContent = nowLearned ? '✓ Aprendido' : '○ Marcar como aprendido';
          const verbCard = actionElement.closest('[data-verb-card]');
          if (verbCard) {
            verbCard.classList.toggle('is-learned', nowLearned);
            verbCard.dataset.learned = nowLearned ? 'true' : 'false';
          }
          updateVerbProgressUI();
          applyVerbFilters();
          renderSidebar();
          showToast(nowLearned ? `“${verb.base}” marcado como aprendido.` : `“${verb.base}” vuelve a pendientes.`);
          announce(nowLearned ? `${verb.base} marcado como aprendido.` : `${verb.base} marcado como pendiente.`);
          break;
        }
        case 'clear-verb-filters': {
          referenceFilters.verbLevel = 'all';
          referenceFilters.verbOnlyPending = false;
          referenceFilters.verbQuery = '';
          const verbSearch = document.querySelector('[data-verb-search]');
          if (verbSearch) verbSearch.value = '';
          applyVerbFilters();
          break;
        }
        case 'filter-song-level':
          referenceFilters.songLevel = actionElement.dataset.level || 'all';
          applySongFilters();
          break;
        case 'clear-song-filters': {
          referenceFilters.songLevel = 'all';
          referenceFilters.songStructure = 'all';
          referenceFilters.songQuery = '';
          const songSearch = document.querySelector('[data-song-search]');
          if (songSearch) {
            songSearch.value = '';
            songSearch.focus({ preventScroll: true });
          }
          const songStructure = document.querySelector('[data-song-structure]');
          if (songStructure) songStructure.value = 'all';
          applySongFilters();
          break;
        }
        case 'scroll-song-section':
          scrollToSongSection(actionElement.dataset.target || '');
          break;
        default:
          break;
      }
    }

    const navLink = event.target.closest('a[href^="#/"]');
    if (navLink) {
      const navHash = navLink.getAttribute('href');
      const isCurrentHash = location.hash === navHash || (location.hash === '' && navHash === '#/home');
      if (navHash === '#/tenses') referenceFilters.tenseLevel = 'all';
      if (navHash === '#/verbs') {
        referenceFilters.verbQuery = '';
        referenceFilters.verbLevel = 'all';
        referenceFilters.verbOnlyPending = false;
      }
      if (navHash === '#/songs') {
        referenceFilters.songQuery = '';
        referenceFilters.songLevel = 'all';
        referenceFilters.songStructure = 'all';
      }
      const sidebarWasOpen = isSidebarOpen();
      closeSidebar(sidebarWasOpen);
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      // Si ya estamos en esa ruta, el hash no cambia y no habrá hashchange:
      // re-renderizamos para aplicar el reinicio de filtros y volver arriba.
      if (isCurrentHash) {
        event.preventDefault();
        renderCurrentRoute();
      }
    }

    if (!event.target.closest('#searchShell')) closeSearchResults();

    const popover = document.getElementById('voicePopover');
    if (popover && popover.open && !event.target.closest('#voicePopover')) popover.open = false;
  }

  function handleChange(event) {
    const voiceSelect = event.target.closest('[data-voice-select]');
    if (voiceSelect) {
      state.voiceURI = voiceSelect.value;
      saveState();
      updateAudioControls();
      return;
    }

    const songStructure = event.target.closest('[data-song-structure]');
    if (songStructure) {
      referenceFilters.songStructure = songStructure.value || 'all';
      applySongFilters();
      return;
    }

    if (event.target.matches('[data-import-file]')) {
      const file = event.target.files && event.target.files[0];
      importProgressFile(file);
      event.target.value = '';
      return;
    }

    const check = event.target.closest('[data-check-index]');
    if (check) {
      const lesson = getCurrentLesson();
      if (!lesson) return;
      const draft = getWritingDraft(lesson);
      const index = Number(check.dataset.checkIndex);
      draft.checks[index] = check.checked;
      draft.updatedAt = Date.now();
      saveState();
    }
  }

  function handleInput(event) {
    if (event.target.matches('[data-fill-input]')) {
      if (practice) practice.input = event.target.value;
      return;
    }

    if (event.target.matches('[data-writing-input]')) {
      updateWritingCounter(event.target);
      return;
    }

    if (event.target.matches('[data-verb-search]')) {
      referenceFilters.verbQuery = event.target.value;
      applyVerbFilters();
      return;
    }

    if (event.target.matches('[data-song-search]')) {
      referenceFilters.songQuery = event.target.value;
      applySongFilters();
    }
  }

  function handleKeydown(event) {
    const target = event.target;

    if ((event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) &&
        !target.matches('input, textarea, select, [contenteditable="true"]')) {
      event.preventDefault();
      const search = document.getElementById('globalSearch');
      if (search) {
        search.focus();
        search.select();
      }
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      const search = document.getElementById('globalSearch');
      if (search) search.focus();
      return;
    }

    if (event.key === 'Escape') {
      closeSearchResults();
      if (isSidebarOpen()) closeSidebar(true);
      else closeSidebar();
      const popover = document.getElementById('voicePopover');
      if (popover) popover.open = false;
      return;
    }

    if (target.id === 'globalSearch') {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSearchActive(searchActiveIndex + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSearchActive(searchActiveIndex - 1);
      } else if (event.key === 'Enter') {
        const options = $$('.search-result');
        if (!options.length) return;
        event.preventDefault();
        const chosen = searchActiveIndex >= 0 ? options[searchActiveIndex] : options[0];
        if (chosen) openSearchResult(chosen.dataset.resultIndex);
      }
      return;
    }

    if ((event.key === 'Enter' || event.key === ' ') && target.matches('[data-flash-card]')) {
      event.preventDefault();
      flipFlashcard();
      return;
    }

    if (event.key === 'Enter' && target.matches('[data-shadow-manual]')) {
      event.preventDefault();
      manualShadowCheck(Number(target.dataset.shadowManual));
      return;
    }

    const stepTab = target.closest('[data-step-tab]');
    if (stepTab && ['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const tabs = $$('[data-step-tab]');
      const currentIndex = tabs.indexOf(stepTab);
      let nextIndex = currentIndex;
      if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
      if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      const nextTab = tabs[nextIndex];
      if (nextTab) {
        const stepId = nextTab.dataset.stepTab;
        goToStep(stepId);
        setTimeout(() => {
          const activeTab = document.querySelector(`[data-step-tab="${stepId}"]`);
          if (activeTab) activeTab.focus({ preventScroll: true });
        }, 50);
      }
    }
  }

  function bindEvents() {
    const menuToggle = document.getElementById('menuToggle');
    const scrim = document.getElementById('sidebarScrim');
    const themeToggle = document.getElementById('themeToggle');
    const focusToggle = document.getElementById('focusToggle');
    const search = document.getElementById('globalSearch');

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        if (isSidebarOpen()) closeSidebar(true);
        else openSidebar();
      });
    }
    if (scrim) scrim.addEventListener('click', () => closeSidebar(true));
    if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
    if (focusToggle) focusToggle.addEventListener('click', toggleFocus);

    if (search) {
      search.addEventListener('input', () => renderSearchResults(search.value));
      search.addEventListener('focus', () => {
        if (search.value.trim()) renderSearchResults(search.value);
      });
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('change', handleChange);
    document.addEventListener('input', handleInput);
    document.addEventListener('keydown', handleKeydown);

    window.addEventListener('hashchange', () => {
      stopActiveShadowRecording();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      closeSidebar();
      renderCurrentRoute();
    });
    window.addEventListener('pagehide', stopActiveShadowRecording);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.addEventListener?.('voiceschanged', updateAudioControls);
      window.speechSynthesis.onvoiceschanged = updateAudioControls;
    }
  }

  /* -----------------------------------------------------------------------
     27. Arranque
     ----------------------------------------------------------------------- */
  function init() {
    buildSearchIndex();
    applyTheme();
    applyFocus();
    renderSidebar();
    updateAudioControls();
    bindEvents();

    if (!location.hash) {
      history.replaceState(null, '', '#/home');
    }
    renderCurrentRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();





