/* =====================================================================
   MUNDIAL 2026 • LIVE DASHBOARD — SCRIPT.JS
   JavaScript Vanilla. Sin frameworks. Organizado por secciones.
===================================================================== */

(() => {
  'use strict';

  /* =====================================================================
     SECCIÓN 1 — DATOS: PARTIDOS REALES (ROUND OF 32 — MUNDIAL 2026)
     =====================================================================
     Fuente: calendario oficial FIFA / cobertura confirmada a fecha
     27 de junio de 2026 (último día de fase de grupos).

     IMPORTANTE — LEE ESTO ANTES DE EDITAR:
     La fase de grupos terminó HOY. Varios cruces de "Round of 32" todavía
     dependían de resultados de la última jornada en el momento de generar
     este archivo. Por eso encontrarás dos tipos de entradas:

       1) Partidos con AMBOS equipos confirmados (homeTeam/awayTeam reales).
       2) Partidos con un equipo aún por definir, marcados con el prefijo
          "Por confirmar:" seguido de la posición oficial del bracket
          (ej. "Por confirmar: 3º Grupo C/D/F/G/H"). Esto NO es un dato
          inventado: es la denominación oficial de FIFA para ese cruce
          hasta que el resultado de grupos lo defina.

     👉 PARA ACTUALIZAR: cuando FIFA confirme el resultado, simplemente
        sustituye el valor de "awayTeam"/"homeTeam" y su bandera
        correspondiente en el objeto del partido. No se necesita tocar
        ninguna otra parte del código.
  ===================================================================== */

  const matches = [
    {
      id: 'm73',
      homeTeam: 'Sudáfrica',
      awayTeam: 'Canadá',
      banderaHome: 'https://flagcdn.com/w160/za.png',
      banderaAway: 'https://flagcdn.com/w160/ca.png',
      hora: '15:00',
      fecha: '2026-06-28',
      estadio: 'SoFi Stadium, Inglewood',
      grupo: 'R32 · Match 73',
      estado: 'proximo',
      // 👉 PEGA AQUÍ TU ENLACE AUTORIZADO (.m3u8 / .mp4 / iframe embed)
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=800&q=60'
    },
    {
      id: 'm75',
      homeTeam: 'Países Bajos',
      awayTeam: 'Marruecos',
      banderaHome: 'https://flagcdn.com/w160/nl.png',
      banderaAway: 'https://flagcdn.com/w160/ma.png',
      hora: '21:00',
      fecha: '2026-06-29',
      estadio: 'Estadio BBVA, Monterrey (México)',
      grupo: 'R32 · Match 75',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=60'
    },
    {
      id: 'm76',
      homeTeam: 'Brasil',
      awayTeam: 'Japón',
      banderaHome: 'https://flagcdn.com/w160/br.png',
      banderaAway: 'https://flagcdn.com/w160/jp.png',
      hora: '13:00',
      fecha: '2026-06-29',
      estadio: 'NRG Stadium, Houston',
      grupo: 'R32 · Match 76',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=60'
    },
    {
      id: 'm74',
      homeTeam: 'Alemania',
      awayTeam: 'Por confirmar: 3º Grupo A/B/C/D/F',
      banderaHome: 'https://flagcdn.com/w160/de.png',
      banderaAway: '',
      hora: '16:30',
      fecha: '2026-06-29',
      estadio: 'Gillette Stadium, Foxborough',
      grupo: 'R32 · Match 74',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1522778034537-20a2486be803?w=800&q=60'
    },
    {
      id: 'm77',
      homeTeam: 'Francia',
      awayTeam: 'Por confirmar: 3º Grupo C/D/F/G/H',
      banderaHome: 'https://flagcdn.com/w160/fr.png',
      banderaAway: '',
      hora: '17:00',
      fecha: '2026-06-30',
      estadio: 'MetLife Stadium, East Rutherford',
      grupo: 'R32 · Match 77',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=800&q=60'
    },
    {
      id: 'm78',
      homeTeam: 'Costa de Marfil',
      awayTeam: 'Por confirmar: Subcampeón Grupo I',
      banderaHome: 'https://flagcdn.com/w160/ci.png',
      banderaAway: '',
      hora: '13:00',
      fecha: '2026-06-30',
      estadio: 'AT&T Stadium, Arlington',
      grupo: 'R32 · Match 78',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=800&q=60'
    },
    {
      id: 'm79',
      homeTeam: 'México',
      awayTeam: 'Por confirmar: 3º Grupo C/E/F/H/I',
      banderaHome: 'https://flagcdn.com/w160/mx.png',
      banderaAway: '',
      hora: '21:00',
      fecha: '2026-06-30',
      estadio: 'Estadio Azteca, Ciudad de México',
      grupo: 'R32 · Match 79',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=800&q=60'
    },
    {
      id: 'm81',
      homeTeam: 'Estados Unidos',
      awayTeam: 'Bosnia y Herzegovina',
      banderaHome: 'https://flagcdn.com/w160/us.png',
      banderaAway: 'https://flagcdn.com/w160/ba.png',
      hora: '20:00',
      fecha: '2026-07-01',
      estadio: "Levi's Stadium, Santa Clara",
      grupo: 'R32 · Match 81',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=60'
    },
    {
      id: 'm80',
      homeTeam: 'Por confirmar: Ganador Grupo L',
      awayTeam: 'Por confirmar: 3º Grupo E/H/I/J/K',
      banderaHome: '',
      banderaAway: '',
      hora: '12:00',
      fecha: '2026-07-01',
      estadio: 'Mercedes-Benz Stadium, Atlanta',
      grupo: 'R32 · Match 80',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=60'
    },
    {
      id: 'm82',
      homeTeam: 'Por confirmar: Ganador Grupo G',
      awayTeam: 'Por confirmar: 3º Grupo A/E/H/I/J',
      banderaHome: '',
      banderaAway: '',
      hora: '16:00',
      fecha: '2026-07-01',
      estadio: 'Lumen Field, Seattle',
      grupo: 'R32 · Match 82',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=800&q=60'
    },
    {
      id: 'm84',
      homeTeam: 'España',
      awayTeam: 'Por confirmar: Subcampeón Grupo J',
      banderaHome: 'https://flagcdn.com/w160/es.png',
      banderaAway: '',
      hora: '15:00',
      fecha: '2026-07-02',
      estadio: 'SoFi Stadium, Inglewood',
      grupo: 'R32 · Match 84',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=800&q=60'
    },
    {
      id: 'm85',
      homeTeam: 'Suiza',
      awayTeam: 'Por confirmar: 3º Grupo E/F/G/I/J',
      banderaHome: 'https://flagcdn.com/w160/ch.png',
      banderaAway: '',
      hora: '23:00',
      fecha: '2026-07-02',
      estadio: 'BC Place, Vancouver (Canadá)',
      grupo: 'R32 · Match 85',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=800&q=60'
    },
    {
      id: 'm83',
      homeTeam: 'Por confirmar: Subcampeón Grupo K',
      awayTeam: 'Por confirmar: Subcampeón Grupo L',
      banderaHome: '',
      banderaAway: '',
      hora: '19:00',
      fecha: '2026-07-02',
      estadio: 'BMO Field, Toronto (Canadá)',
      grupo: 'R32 · Match 83',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=800&q=60'
    },
    {
      id: 'm88',
      homeTeam: 'Australia',
      awayTeam: 'Egipto',
      banderaHome: 'https://flagcdn.com/w160/au.png',
      banderaAway: 'https://flagcdn.com/w160/eg.png',
      hora: '14:00',
      fecha: '2026-07-03',
      estadio: 'AT&T Stadium, Arlington',
      grupo: 'R32 · Match 88',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1522778034537-20a2486be803?w=800&q=60'
    },
    {
      id: 'm86',
      homeTeam: 'Argentina',
      awayTeam: 'Cabo Verde',
      banderaHome: 'https://flagcdn.com/w160/ar.png',
      banderaAway: 'https://flagcdn.com/w160/cv.png',
      hora: '18:00',
      fecha: '2026-07-03',
      estadio: 'Hard Rock Stadium, Miami Gardens',
      grupo: 'R32 · Match 86',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=800&q=60'
    },
    {
      id: 'm87',
      homeTeam: 'Colombia',
      awayTeam: 'Por confirmar: 3º Grupo D/E/I/J/L',
      banderaHome: 'https://flagcdn.com/w160/co.png',
      banderaAway: '',
      hora: '21:30',
      fecha: '2026-07-03',
      estadio: 'Arrowhead Stadium, Kansas City',
      grupo: 'R32 · Match 87',
      estado: 'proximo',
      stream: '',
      tipo: 'auto',
      thumbnail: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=800&q=60'
    }
  ];

  /* =====================================================================
     SECCIÓN 2 — ESTADO GLOBAL DE LA APP
  ===================================================================== */

  const state = {
    activeMatchId: matches[0].id,
    searchTerm: '',
    activeFilter: 'todos',
    favorites: loadFavorites(),
    hlsInstance: null
  };

  /* =====================================================================
     SECCIÓN 3 — UTILIDADES (funciones reutilizables, sin repetición)
  ===================================================================== */

  /** Devuelve un partido por su id */
  function getMatchById(id) {
    return matches.find((m) => m.id === id);
  }

  /** Combina fecha + hora del partido en un objeto Date */
  function getMatchDateTime(match) {
    return new Date(`${match.fecha}T${match.hora}:00`);
  }

  /** true si el partido es "hoy" según la fecha del sistema */
  function isToday(match) {
    const today = new Date();
    const matchDate = new Date(`${match.fecha}T00:00:00`);
    return (
      today.getFullYear() === matchDate.getFullYear() &&
      today.getMonth() === matchDate.getMonth() &&
      today.getDate() === matchDate.getDate()
    );
  }

  /** Carga favoritos desde localStorage (clave dedicada del proyecto) */
  function loadFavorites() {
    try {
      const raw = localStorage.getItem('mundial2026_favorites');
      return raw ? JSON.parse(raw) : [];
    } catch (err) {
      console.warn('No se pudieron leer los favoritos guardados:', err);
      return [];
    }
  }

  /** Persiste favoritos en localStorage */
  function saveFavorites() {
    try {
      localStorage.setItem('mundial2026_favorites', JSON.stringify(state.favorites));
    } catch (err) {
      console.warn('No se pudieron guardar los favoritos:', err);
    }
  }

  function isFavorite(matchId) {
    return state.favorites.includes(matchId);
  }

  function toggleFavorite(matchId) {
    state.favorites = isFavorite(matchId)
      ? state.favorites.filter((id) => id !== matchId)
      : [...state.favorites, matchId];
    saveFavorites();
    renderMatches();
    updateActivePlayerInfo(getMatchById(state.activeMatchId));
    updateSidePanel();
  }

  /** Etiqueta legible + clase CSS para el estado de un partido */
  function getStatusMeta(estado) {
    switch (estado) {
      case 'en-directo':
        return { label: 'EN DIRECTO', cls: 'status-en-directo' };
      case 'finalizado':
        return { label: 'FINALIZADO', cls: 'status-finalizado' };
      default:
        return { label: 'PRÓXIMO', cls: 'status-proximo' };
    }
  }

  /* =====================================================================
     SECCIÓN 4 — REPRODUCTOR (detección automática .m3u8 / .mp4 / iframe)
  ===================================================================== */

  const videoEl = document.getElementById('video-player');
  const iframeEl = document.getElementById('iframe-player');
  const liveBadge = document.getElementById('live-badge');

  /**
   * Carga un partido en el reproductor detectando automáticamente
   * el tipo de enlace:
   *   - Termina en .m3u8        -> HLS.js (o HLS nativo en Safari/iOS)
   *   - Termina en .mp4         -> <video> HTML5 estándar
   *   - Cualquier otro caso     -> se trata como iframe embed
   *
   * 👉 PEGA TUS ENLACES AUTORIZADOS en el campo "stream" de cada partido
   *    en el array `matches` (arriba). No hace falta tocar esta función.
   */
  function loadStreamForMatch(match) {
    // Limpieza de cualquier instancia HLS previa para evitar fugas de memoria
    if (state.hlsInstance) {
      state.hlsInstance.destroy();
      state.hlsInstance = null;
    }
    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.load();

    const url = (match.stream || '').trim();

    // Sin enlace todavía: mostramos el reproductor en estado neutro
    if (!url) {
      videoEl.classList.remove('hidden');
      iframeEl.classList.add('hidden');
      iframeEl.removeAttribute('src');
      videoEl.poster = match.thumbnail || '';
      return;
    }

    const isM3U8 = url.toLowerCase().includes('.m3u8');
    const isMp4 = url.toLowerCase().endsWith('.mp4');

    if (isM3U8) {
      videoEl.classList.remove('hidden');
      iframeEl.classList.add('hidden');
      iframeEl.removeAttribute('src');

      if (window.Hls && window.Hls.isSupported()) {
        const hls = new window.Hls();
        hls.loadSource(url);
        hls.attachMedia(videoEl);
        state.hlsInstance = hls;
      } else if (videoEl.canPlayType('application/vnd.apple.mpegurl')) {
        // Safari / iOS soportan HLS nativo sin necesitar HLS.js
        videoEl.src = url;
      }
    } else if (isMp4) {
      videoEl.classList.remove('hidden');
      iframeEl.classList.add('hidden');
      iframeEl.removeAttribute('src');
      videoEl.src = url;
    } else {
      // Cualquier otro enlace (YouTube embed, iframe de proveedor, etc.)
      videoEl.classList.add('hidden');
      iframeEl.classList.remove('hidden');
      iframeEl.src = url;
    }
  }

  /* =====================================================================
     SECCIÓN 5 — RENDERIZADO: INFO DEL PARTIDO ACTIVO
  ===================================================================== */

  function updateActivePlayerInfo(match) {
    if (!match) return;

    document.getElementById('active-flag-home').src = match.banderaHome || '';
    document.getElementById('active-flag-home').alt = match.homeTeam;
    document.getElementById('active-flag-away').src = match.banderaAway || '';
    document.getElementById('active-flag-away').alt = match.awayTeam;

    document.getElementById('active-home').textContent = match.homeTeam;
    document.getElementById('active-away').textContent = match.awayTeam;

    document.getElementById('active-hora').textContent = `⏱ ${match.hora}`;
    document.getElementById('active-estadio').textContent = `📍 ${match.estadio}`;
    document.getElementById('active-grupo').textContent = `🏆 ${match.grupo}`;

    const statusMeta = getStatusMeta(match.estado);
    const estadoPill = document.getElementById('active-estado');
    estadoPill.textContent = statusMeta.label;
    estadoPill.className = `meta-pill estado-pill ${statusMeta.cls}`;

    liveBadge.classList.toggle('hidden', match.estado !== 'en-directo');

    const favBtn = document.getElementById('btn-favorite-active');
    favBtn.classList.toggle('is-favorite', isFavorite(match.id));
  }

  /** Cambia el partido activo: actualiza reproductor + info, sin recargar la página */
  function setActiveMatch(matchId) {
    const match = getMatchById(matchId);
    if (!match) return;

    state.activeMatchId = matchId;
    loadStreamForMatch(match);
    updateActivePlayerInfo(match);
    renderMatches(); // refresca el resaltado "is-active" en las cards
  }

  /* =====================================================================
     SECCIÓN 6 — RENDERIZADO: GRID DE PARTIDOS (con filtros y búsqueda)
  ===================================================================== */

  const matchesGrid = document.getElementById('matches-grid');
  const emptyState = document.getElementById('empty-state');
  const matchesCountLabel = document.getElementById('matches-count-label');

  /** Aplica filtro de estado + término de búsqueda sobre el array maestro */
  function getFilteredMatches() {
    return matches.filter((match) => {
      // --- filtro de pestaña ---
      let passesFilter = true;
      if (state.activeFilter === 'hoy') passesFilter = isToday(match);
      else if (state.activeFilter === 'en-directo') passesFilter = match.estado === 'en-directo';
      else if (state.activeFilter === 'finalizados') passesFilter = match.estado === 'finalizado';
      else if (state.activeFilter === 'proximos') passesFilter = match.estado === 'proximo';

      if (!passesFilter) return false;

      // --- término de búsqueda (equipo, estadio o grupo) ---
      if (!state.searchTerm) return true;
      const haystack = `${match.homeTeam} ${match.awayTeam} ${match.estadio} ${match.grupo}`.toLowerCase();
      return haystack.includes(state.searchTerm.toLowerCase());
    });
  }

  /** Crea el HTML de una sola card de partido */
  function createMatchCardHTML(match) {
    const statusMeta = getStatusMeta(match.estado);
    const isActive = match.id === state.activeMatchId;
    const fav = isFavorite(match.id);

    return `
      <article class="match-card ${isActive ? 'is-active' : ''}" data-match-id="${match.id}" role="button" tabindex="0" aria-label="Ver ${match.homeTeam} vs ${match.awayTeam}">
        <div class="match-card-top">
          <span class="match-group-tag">${match.grupo}</span>
          <span class="match-status ${statusMeta.cls}">${statusMeta.label}</span>
        </div>

        <div class="match-teams-row">
          <div class="match-team">
            ${match.banderaHome ? `<img src="${match.banderaHome}" alt="${match.homeTeam}">` : ''}
            <span>${match.homeTeam}</span>
          </div>
          <span class="match-vs">VS</span>
          <div class="match-team">
            ${match.banderaAway ? `<img src="${match.banderaAway}" alt="${match.awayTeam}">` : ''}
            <span>${match.awayTeam}</span>
          </div>
        </div>

        <div class="match-card-bottom">
          <span class="match-stadium">📍 ${match.estadio} · ⏱ ${match.hora}</span>
          <div class="match-actions">
            <button class="card-fav-btn ${fav ? 'is-favorite' : ''}" data-fav-id="${match.id}" type="button" aria-label="Marcar favorito">
              <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.7-10-9.3C.5 8 2 4.5 5.6 4A5 5 0 0 1 12 7a5 5 0 0 1 6.4-3 5.4 5.4 0 0 1 3.6 7.7C19.5 16.3 12 21 12 21Z" fill="currentColor"/></svg>
            </button>
            <button class="btn-watch" data-watch-id="${match.id}" type="button">VER EN VIVO</button>
          </div>
        </div>

        <!-- Marca de agua sutil en cada card -->
        <div class="watermark-tile" aria-hidden="true"></div>
      </article>
    `;
  }

  /** Vuelve a pintar el grid completo de partidos según filtros/búsqueda activos */
  function renderMatches() {
    const filtered = getFilteredMatches();

    matchesCountLabel.textContent = `${filtered.length} partido${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
      matchesGrid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    matchesGrid.innerHTML = filtered.map(createMatchCardHTML).join('');
  }

  /* =====================================================================
     SECCIÓN 7 — PANEL LATERAL (resumen en vivo)
  ===================================================================== */

  function updateSidePanel() {
    const upcoming = matches
      .filter((m) => m.estado === 'proximo')
      .sort((a, b) => getMatchDateTime(a) - getMatchDateTime(b))[0];

    document.getElementById('panel-next-match').textContent = upcoming
      ? `${upcoming.homeTeam} vs ${upcoming.awayTeam}`
      : 'Sin próximos partidos';

    document.getElementById('panel-total-matches').textContent = matches.length;
    document.getElementById('panel-live-count').textContent = matches.filter((m) => m.estado === 'en-directo').length;
    document.getElementById('panel-fav-count').textContent = state.favorites.length;
  }

  /* =====================================================================
     SECCIÓN 8 — CONTADOR (cuenta atrás al próximo partido, cada segundo)
  ===================================================================== */

  function tickCountdown() {
    const upcoming = matches
      .filter((m) => m.estado === 'proximo')
      .sort((a, b) => getMatchDateTime(a) - getMatchDateTime(b))[0];

    if (!upcoming) return;

    const diff = getMatchDateTime(upcoming).getTime() - Date.now();
    const safeDiff = Math.max(diff, 0);

    const days = Math.floor(safeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((safeDiff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((safeDiff / (1000 * 60)) % 60);
    const secs = Math.floor((safeDiff / 1000) % 60);

    document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
  }

  /* =====================================================================
     SECCIÓN 9 — RELOJ DE CABECERA (hora y fecha actuales)
  ===================================================================== */

  const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function tickClock() {
    const now = new Date();
    document.getElementById('header-time').textContent = now.toLocaleTimeString('es-ES', { hour12: false });
    document.getElementById('header-date').textContent =
      `${WEEKDAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;
  }

  /* =====================================================================
     SECCIÓN 10 — EVENTOS DE INTERFAZ
  ===================================================================== */

  function setupEventListeners() {
    // --- Delegación de eventos sobre el grid de partidos ---
    matchesGrid.addEventListener('click', (event) => {
      const watchBtn = event.target.closest('[data-watch-id]');
      const favBtn = event.target.closest('[data-fav-id]');
      const card = event.target.closest('.match-card');

      if (watchBtn) {
        setActiveMatch(watchBtn.dataset.watchId);
        return;
      }
      if (favBtn) {
        toggleFavorite(favBtn.dataset.favId);
        return;
      }
      if (card) {
        setActiveMatch(card.dataset.matchId);
      }
    });

    // Accesibilidad: activar card con teclado (Enter / Espacio)
    matchesGrid.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const card = event.target.closest('.match-card');
      if (card) {
        event.preventDefault();
        setActiveMatch(card.dataset.matchId);
      }
    });

    // --- Favorito del partido activo (botón grande sobre el reproductor) ---
    document.getElementById('btn-favorite-active').addEventListener('click', () => {
      toggleFavorite(state.activeMatchId);
    });

    // --- Buscador instantáneo ---
    document.getElementById('search-input').addEventListener('input', (event) => {
      state.searchTerm = event.target.value;
      renderMatches();
    });

    // --- Filtros (Todos / Hoy / En directo / Finalizados / Próximos) ---
    document.getElementById('filter-bar').addEventListener('click', (event) => {
      const chip = event.target.closest('.filter-chip');
      if (!chip) return;

      document.querySelectorAll('.filter-chip').forEach((el) => {
        el.classList.remove('is-active');
        el.setAttribute('aria-selected', 'false');
      });
      chip.classList.add('is-active');
      chip.setAttribute('aria-selected', 'true');

      state.activeFilter = chip.dataset.filter;
      renderMatches();
    });

    // --- Botón modo oscuro (preparado para una futura variante de tema) ---
    document.getElementById('btn-theme').addEventListener('click', () => {
      document.body.classList.toggle('theme-alt');
      // 👉 Aquí se puede ampliar con una paleta clara/alternativa si se desea
    });

    // --- Botón pantalla completa ---
    document.getElementById('btn-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });
  }

  /* =====================================================================
     SECCIÓN 11 — PANTALLA DE CARGA (splash)
  ===================================================================== */

  function initSplashScreen() {
    const splash = document.getElementById('splash-screen');
    const appRoot = document.getElementById('app-root');

    // Tiempo total del splash: ~2.6s (acorde a la animación de la barra)
    window.setTimeout(() => {
      splash.classList.add('is-hidden');
      appRoot.classList.add('is-visible');
    }, 2600);

    // Por accesibilidad: elimina el splash del flujo tras la transición
    window.setTimeout(() => {
      splash.style.display = 'none';
    }, 3400);
  }

  /* =====================================================================
     SECCIÓN 12 — INICIALIZACIÓN DE LA APP
  ===================================================================== */

  function init() {
    initSplashScreen();
    setupEventListeners();

    renderMatches();
    updateSidePanel();
    setActiveMatch(state.activeMatchId);

    tickClock();
    tickCountdown();
    window.setInterval(tickClock, 1000);
    window.setInterval(tickCountdown, 1000);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
