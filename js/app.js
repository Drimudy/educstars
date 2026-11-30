/**
 * EDUCSTARS - Multi-Page Application Logic & Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initGalaxyBackground();
  initNavbarAndMobileApp();
  initStatsCounter();
  initStarTalentsShowcase();
  initPolesShowcase();
  initTalentsHub();
  initLeaderboardAndFixtures();
  initTestimonials();
  initTeamShowcase();
  initTeamPage();
  initBlogHub();
  initFeaturedBlog();
  initRegistrationForm();
  initScoutModal();
  initSecretAdminShortcut();
});

/* ==========================================================================
   ACCÈS DISCRET AU BACK-OFFICE (RACCOURCI CLAVIER + TRIPLE-CLIC LOGO)
   ========================================================================== */
function initSecretAdminShortcut() {
  // 1. Raccourci clavier : Ctrl + Shift + A (ou Cmd + Shift + A sur Mac)
  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      e.preventDefault();
      window.location.href = 'admin.html';
    }
  });

  // 2. Triple-clic discret sur le logo officiel dans l'en-tête
  const brandLogo = document.querySelector('.brand-logo');
  if (brandLogo) {
    let clickCount = 0;
    let clickTimer = null;
    brandLogo.addEventListener('click', (e) => {
      clickCount++;
      if (clickCount === 3) {
        e.preventDefault();
        window.location.href = 'admin.html';
        clickCount = 0;
        clearTimeout(clickTimer);
      } else {
        clearTimeout(clickTimer);
        clickTimer = setTimeout(() => {
          clickCount = 0;
        }, 600);
      }
    });
  }
}

/* ==========================================================================
   1. NAVBAR & MOBILE BOTTOM APP BAR
   ========================================================================== */
function initNavbarAndMobileApp() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  // Desktop active links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Mobile App Bar active tab
  const appTabs = document.querySelectorAll('.app-tab-item');
  appTabs.forEach(tab => {
    const href = tab.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });
}

/* ==========================================================================
   GARDE MOBILE CLASSEMENTS (SORTIE DE CLASSEMENTS SUR MOBILE)
   ========================================================================== */
function initClassementsMobileGuard() {
  // Mobile guard désactivé : les classements sont désormais pleinement accessibles sur mobile
}

/* ==========================================================================
   PRÉSENTATION DE L'ÉQUIPE EDUCSTARS (ACCUEIL & PAGE ÉQUIPE DÉDIÉE)
   ========================================================================== */
function initTeamShowcase() {
  const container = document.getElementById('team-showcase-grid');
  if (!container || !EDUCSTARS_DATA.team) return;

  // Afficher les membres clés sur la page d'accueil
  container.innerHTML = EDUCSTARS_DATA.team.map(member => `
    <div class="team-card ${member.isLeader ? 'leader-card' : ''}">
      <div class="team-avatar-box">
        <img src="${member.avatar}" alt="${member.name}" class="team-avatar-img" loading="lazy">
        <span class="team-badge">${member.badge}</span>
      </div>
      <div class="team-info">
        <h3 class="team-name">${member.name}</h3>
        <div class="team-role">${member.role}</div>
        <p class="team-bio">${member.bio}</p>
        <div class="team-quote">« ${member.quote} »</div>
        <div class="team-footer">
          <span class="team-dept">${member.department}</span>
          <a href="equipe.html#${member.id}" class="team-profile-link" title="En savoir plus">Profil ➔</a>
        </div>
      </div>
    </div>
  `).join('');
}

function initTeamPage() {
  const fullGrid = document.getElementById('team-full-grid');
  if (!fullGrid || !EDUCSTARS_DATA.team) return;

  fullGrid.innerHTML = EDUCSTARS_DATA.team.map(member => `
    <div class="team-card team-card-expanded ${member.isLeader ? 'leader-card' : ''}" id="${member.id}">
      <div class="team-avatar-box">
        <img src="${member.avatar}" alt="${member.name}" class="team-avatar-img" loading="lazy">
        <span class="team-badge">${member.badge}</span>
      </div>
      <div class="team-info">
        <div class="team-top-meta">
          <span class="team-dept-badge">${member.department}</span>
          ${member.isLeader ? '<span class="team-gov-badge">Gouvernance</span>' : ''}
        </div>
        <h3 class="team-name">${member.name}</h3>
        <div class="team-role">${member.role}</div>
        <p class="team-bio">${member.bio}</p>
        <div class="team-quote">« ${member.quote} »</div>
        
        <div class="team-contact-actions">
          ${member.email ? `<a href="mailto:${member.email}" class="team-contact-btn"><i class="contact-icon">✉️</i> ${member.email}</a>` : ''}
          ${member.phone ? `<a href="tel:${member.phone.replace(/\s+/g, '')}" class="team-contact-btn"><i class="contact-icon">📞</i> ${member.phone}</a>` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   2. ANIMATED STATS COUNTER
   ========================================================================== */
function initStatsCounter() {
  const statsElements = document.querySelectorAll('.stat-number[data-target]');
  if (statsElements.length === 0) return;
  let animated = false;

  const animateNumbers = () => {
    if (animated) return;
    statsElements.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      let current = 0;
      const increment = Math.ceil(target / 45);
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, 30);
    });
    animated = true;
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateNumbers();
      }
    });
  }, { threshold: 0.2 });

  const statsBanner = document.querySelector('.hero-stats-row') || document.querySelector('.stats-banner');
  if (statsBanner) observer.observe(statsBanner);

  // Synchronisation en direct du compteur de collèges si de nouvelles écoles s'enregistrent
  if (window.educstarsRealtime) {
    window.educstarsRealtime.subscribe(colleges => {
      if (!Array.isArray(colleges) || colleges.length === 0) return;
      statsElements.forEach(el => {
        const labelEl = el.nextElementSibling;
        if (labelEl && labelEl.textContent.toLowerCase().includes('collège')) {
          el.setAttribute('data-target', colleges.length);
          if (animated) {
            el.textContent = colleges.length;
          }
        }
      });
    });
  }
}

/* ==========================================================================
   3. LES 3 PÔLES SHOWCASE
   ========================================================================== */
function initPolesShowcase() {
  const container = document.getElementById('poles-container');
  if (!container) return;

  container.innerHTML = EDUCSTARS_DATA.poles.map(pole => `
    <div class="pole-card" style="--card-accent: ${pole.color};">
      <div class="pole-card-image">
        <img src="${pole.image}" alt="${pole.name}" loading="lazy">
        <div class="pole-tag">
          <span>${pole.icon}</span> ${pole.name}
        </div>
      </div>
      <div class="pole-card-body">
        <h3 class="pole-title">${pole.name}</h3>
        <p class="pole-desc">${pole.description}</p>
        <div class="pole-metrics-chips">
          ${pole.highlightMetrics.map(m => `<span class="metric-chip">⚡ ${m}</span>`).join('')}
        </div>
        <a href="talents.html?pole=${pole.id}" class="btn btn-glass btn-sm" style="margin-top: 0.5rem;">
          Voir les pépites ${pole.icon}
        </a>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   4. PÉPITES EN VEDETTE SHOWCASE (PAGE D'ACCUEIL)
   ========================================================================== */
function initStarTalentsShowcase() {
  const container = document.getElementById('talents-showcase-container');
  if (!container) return;

  const featured = [
    EDUCSTARS_DATA.talents.find(t => t.id === 'foot-1'),
    EDUCSTARS_DATA.talents.find(t => t.id === 'game-1'),
    EDUCSTARS_DATA.talents.find(t => t.id === 'dance-1')
  ].filter(Boolean);

  container.innerHTML = featured.map(t => {
    const poleIcon = t.pole === 'football' ? '⚽ Foot' : t.pole === 'gaming' ? '🎮 eSport' : '💃 Danse';
    const intsScore = t.intsScore || t.rating;
    return `
      <div class="talent-vip-card" onclick="openTalentModal('${t.id}')" style="--card-accent: ${t.badgeColor};">
        <div class="talent-vip-image-box">
          <img src="${t.photo}" alt="${t.name}" loading="lazy">
          
          <div class="talent-vip-rating">
            <div class="score">${intsScore}</div>
            <div class="pos">INTS /100</div>
          </div>

          <div class="talent-vip-pole-tag" style="border-color: ${t.badgeColor};">
            ${poleIcon}
          </div>
        </div>

        <div class="talent-vip-body">
          <div class="talent-vip-name">
            ${t.name} <span>"${t.nickname}"</span>
          </div>

          <div class="talent-vip-school">
            🏛️ ${t.college} (${t.city})
          </div>

          <div class="talent-vip-distinction">
            🏆 ${t.badge}
          </div>

          <!-- Morpho & Identity quick tags -->
          <div class="talent-morpho-chips">
            <span class="morpho-tag">📏 ${t.identity.heightCm} cm</span>
            <span class="morpho-tag">⚖️ ${t.identity.weightKg} kg</span>
            <span class="morpho-tag">🎓 ${t.identity.classLevel}</span>
          </div>

          <p class="talent-vip-bio">
            ${t.bio}
          </p>

          <div class="talent-vip-stats-preview">
            <div class="attr-box">
              <div class="attr-val">${t.athleticProfile.average}</div>
              <div class="attr-lbl">Athlétique</div>
            </div>
            <div class="attr-box">
              <div class="attr-val">${t.technicalProfile.average}</div>
              <div class="attr-lbl">Technique</div>
            </div>
            <div class="attr-box">
              <div class="attr-val">${t.mentalProfile.average}</div>
              <div class="attr-lbl">Mental</div>
            </div>
          </div>

          <div class="talent-vip-footer">
            <span style="font-size: 0.8rem; color: var(--text-dim);">👤 ${t.age} ans</span>
            <button class="btn btn-orange btn-sm" onclick="event.stopPropagation(); openTalentModal('${t.id}')">
              Fiche INTS & Radar 📊
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Effet interactif 3D Tilt au survol
  const cards = container.querySelectorAll('.talent-vip-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-10px) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ==========================================================================
   5. TALENTS HUB & FILTERS (PAGE TALENTS.HTML)
   ========================================================================== */
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'ints-desc';

function initTalentsHub() {
  const container = document.getElementById('talents-grid');
  if (!container) return;

  // Check URL query parameters for pole pre-selection (ex: ?pole=football)
  const urlParams = new URLSearchParams(window.location.search);
  const poleParam = urlParams.get('pole');
  if (poleParam) {
    currentFilter = poleParam;
  }

  const polePills = document.querySelectorAll('.pole-pill');
  const searchInput = document.getElementById('scout-search-input') || document.getElementById('talent-search');
  const sortSelect = document.getElementById('scout-sort-select') || document.getElementById('talent-sort');

  polePills.forEach(pill => {
    if (pill.getAttribute('data-pole') === currentFilter) {
      polePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
    }

    pill.addEventListener('click', () => {
      polePills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentFilter = pill.getAttribute('data-pole');
      renderTalents();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value.toLowerCase().trim();
      renderTalents();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderTalents();
    });
  }

  renderTalents();
}

function renderTalents() {
  const container = document.getElementById('talents-grid');
  if (!container) return;

  let list = [...EDUCSTARS_DATA.talents];

  // Filter by pole
  if (currentFilter !== 'all') {
    list = list.filter(t => t.pole === currentFilter);
  }

  // Filter by search text
  if (currentSearch) {
    list = list.filter(t => 
      t.name.toLowerCase().includes(currentSearch) ||
      t.nickname.toLowerCase().includes(currentSearch) ||
      t.college.toLowerCase().includes(currentSearch) ||
      t.city.toLowerCase().includes(currentSearch) ||
      (t.identity && t.identity.position.toLowerCase().includes(currentSearch))
    );
  }

  // Sort list
  if (currentSort === 'ints-desc' || currentSort === 'rating-desc') {
    list.sort((a, b) => (b.intsScore || b.rating) - (a.intsScore || a.rating));
  } else if (currentSort === 'age-asc') {
    list.sort((a, b) => a.age - b.age);
  } else if (currentSort === 'name-asc') {
    list.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
        <h3>Aucun talent ne correspond à vos critères</h3>
        <p style="margin-top: 0.5rem;">Essayez d'ajuster votre recherche ou de sélectionner un autre pôle.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(talent => renderTalentCardHTML(talent)).join('');
}

function renderTalentCardHTML(talent) {
  const intsScore = talent.intsScore || talent.rating;
  return `
    <div class="talent-card" onclick="openTalentModal('${talent.id}')">
      <div class="talent-card-top">
        <img src="${talent.photo}" alt="${talent.name}" class="talent-photo" loading="lazy">
        
        <div class="talent-rating-badge">
          <div class="score">${intsScore}</div>
          <div class="pos">INTS /100</div>
        </div>

        <div class="talent-pole-badge">
          ${talent.pole === 'football' ? '⚽ Foot' : talent.pole === 'gaming' ? '🎮 eSport' : '💃 Danse'}
        </div>
      </div>

      <div class="talent-card-body">
        <div class="talent-header-info">
          <div>
            <h3 class="talent-name">${talent.name}</h3>
            <div class="talent-school">🏛️ ${talent.college} (${talent.city})</div>
          </div>
        </div>

        <div class="talent-distinction">
          🏆 ${talent.badge}
        </div>

        <!-- Identity & Morphology Pills -->
        <div class="talent-morpho-chips">
          <span class="morpho-tag">📏 ${talent.identity.heightCm} cm</span>
          <span class="morpho-tag">⚖️ ${talent.identity.weightKg} kg</span>
          <span class="morpho-tag">🎓 ${talent.identity.classLevel}</span>
        </div>

        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
          ${talent.bio}
        </p>

        <div class="talent-attributes-preview">
          <div class="attr-box">
            <div class="attr-val">${talent.athleticProfile.average}</div>
            <div class="attr-lbl">Athlétique</div>
          </div>
          <div class="attr-box">
            <div class="attr-val">${talent.technicalProfile.average}</div>
            <div class="attr-lbl">Technique</div>
          </div>
          <div class="attr-box">
            <div class="attr-val">${talent.mentalProfile.average}</div>
            <div class="attr-lbl">Mental</div>
          </div>
        </div>

        <div class="talent-card-footer">
          <span style="font-size: 0.8rem; color: var(--text-dim);">👤 Âge : ${talent.age} ans</span>
          <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); openTalentModal('${talent.id}')">
            Fiche INTS 📊
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   6. LEADERBOARD (CLASSEMENT NATIONAL INTS & COLLÈGES) & FIXTURES
   ========================================================================== */
function initLeaderboardAndFixtures() {
  const intsTableBody = document.getElementById('ints-standings-table-body');
  const standingsContainer = document.getElementById('standings-table-body');
  const fixturesContainer = document.getElementById('fixtures-container');

  // 1. Classement National des Talents INTS
  if (intsTableBody) {
    const sortedTalents = [...EDUCSTARS_DATA.talents].sort((a, b) => (b.intsScore || b.rating) - (a.intsScore || a.rating));
    intsTableBody.innerHTML = sortedTalents.map((t, index) => {
      const rank = index + 1;
      const poleIcon = t.pole === 'football' ? '⚽' : t.pole === 'gaming' ? '🎮' : '💃';
      return `
        <tr onclick="openTalentModal('${t.id}')" style="cursor: pointer;">
          <td>
            <span class="rank-badge ${rank === 1 ? 'rank-1' : rank === 2 ? 'rank-2' : rank === 3 ? 'rank-3' : 'rank-default'}">
              #${rank}
            </span>
          </td>
          <td>
            <div class="talent-table-profile">
              <img src="${t.photo}" alt="${t.name}" class="talent-table-thumb">
              <div>
                <div style="font-weight: 700; color: #fff;">${t.name} <span style="font-size: 0.8rem; color: var(--color-cyan);">(${t.nickname})</span></div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${poleIcon} ${t.identity.discipline} • ${t.age} ans</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight: 600; color: #fff;">${t.college}</div>
            <div style="font-size: 0.75rem; color: var(--text-dim);">${t.city} • Classe : ${t.identity.classLevel}</div>
          </td>
          <td>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span class="ints-score-badge">${t.intsScore || t.rating} /100</span>
            </div>
          </td>
          <td>
            <div class="ints-mini-breakdown">
              <span title="Physique : ${t.athleticProfile.average}/10">🏃 ${t.athleticProfile.average}</span>
              <span title="Technique : ${t.technicalProfile.average}/10">⚡ ${t.technicalProfile.average}</span>
              <span title="Mental : ${t.mentalProfile.average}/10">🧠 ${t.mentalProfile.average}</span>
              <span title="Cognitif : ${t.cognitiveProfile.average}/10">👁️ ${t.cognitiveProfile.average}</span>
            </div>
          </td>
          <td style="text-align: right;">
            <button class="btn btn-orange btn-sm" onclick="event.stopPropagation(); openTalentModal('${t.id}')">
              Détails ➔
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  if (standingsContainer) {
    const renderStandings = (colleges) => {
      const countEl = document.getElementById('live-colleges-count');

      if (!Array.isArray(colleges) || colleges.length === 0) {
        if (countEl) countEl.textContent = '0';
        standingsContainer.innerHTML = `
          <tr>
            <td colspan="3" style="text-align: center; padding: 2.75rem 1rem; color: var(--text-muted);">
              <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🏫</div>
              <div style="font-weight: 700; font-size: 1.1rem; color: #fff;">Prêt pour les Inscriptions Officielles</div>
              <p style="font-size: 0.88rem; color: var(--text-dim); margin: 0.4rem auto 1.25rem; max-width: 440px;">
                Tous les collèges fictifs ont été retirés. La base est prête pour l'enregistrement de vos vrais établissements scolaires.
              </p>
              <a href="inscription.html" class="btn btn-orange btn-sm" style="display: inline-flex; align-items: center; gap: 0.4rem;">
                + Enregistrer le Premier Collège
              </a>
            </td>
          </tr>
        `;
        return;
      }

      // Trier par points décroissants
      const sorted = [...colleges].sort((a, b) => (b.points || 0) - (a.points || 0));

      if (countEl) countEl.textContent = sorted.length;

      standingsContainer.innerHTML = sorted.map((c, index) => {
        const rank = index + 1;
        const isRecent = c.isNew || (c.createdAt && (Date.now() - new Date(c.createdAt).getTime()) < 3600000 * 24);
        return `
          <tr class="${isRecent ? 'new-college-row' : ''}" style="${isRecent ? 'background: rgba(0, 180, 216, 0.08);' : ''}">
            <td>
              <span class="rank-badge ${rank === 1 ? 'rank-1' : rank === 2 ? 'rank-2' : rank === 3 ? 'rank-3' : 'rank-default'}">
                ${rank}
              </span>
            </td>
            <td>
              <div class="college-name-cell">
                <span style="font-size: 1.25rem;">${c.logo || '🏛️'}</span>
                <div>
                  <div style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
                    <span style="font-weight: 700; color: #fff;">${c.name}</span>
                    ${isRecent ? '<span class="badge" style="background: rgba(255,109,0,0.25); color: #ff9e00; border: 1px solid #ff6d00; font-size: 0.65rem; padding: 2px 6px;">EN DIRECT</span>' : ''}
                  </div>
                  <small style="color: var(--text-dim); font-size: 0.75rem;">${c.city || 'Cotonou'} ${c.department ? '• ' + c.department : ''}</small>
                </div>
              </div>
            </td>
            <td style="font-weight: 800; color: var(--color-cyan);">${c.points || 500} pts</td>
          </tr>
        `;
      }).join('');
    };

    if (window.educstarsRealtime) {
      window.educstarsRealtime.subscribe(renderStandings);
    } else {
      renderStandings(EDUCSTARS_DATA.colleges);
    }
  }

  if (fixturesContainer) {
    fixturesContainer.innerHTML = EDUCSTARS_DATA.fixtures.map(f => `
      <div class="fixture-card ${f.status === 'live' ? 'fixture-live' : ''}">
        <div class="fixture-head">
          <span class="fixture-pole">
            <span class="pole-dot"></span> ${f.poleName}
          </span>
          ${f.status === 'live' 
            ? '<span class="badge badge-live">🔴 EN DIRECT</span>' 
            : '<span class="badge badge-glow">📅 PROGRAMMÉ</span>'}
        </div>

        <div class="fixture-matchup">
          <div class="team team-a">${f.teamA}</div>
          <div class="fixture-center-badge">
            ${f.score 
              ? `<div class="live-score-pill">${f.score}</div>` 
              : '<div class="vs-badge">VS</div>'}
          </div>
          <div class="team team-b">${f.teamB}</div>
        </div>

        <div class="fixture-meta">
          <div class="fixture-meta-item">
            <span class="meta-icon">📍</span>
            <span>${f.venue}</span>
          </div>
          <div class="fixture-meta-item">
            <span class="meta-icon">⏰</span>
            <span>${f.date}</span>
          </div>
        </div>
      </div>
    `).join('');
  }
}

/* ==========================================================================
   7. TESTIMONIALS & BLOG
   ========================================================================== */
function initTestimonials() {
  const container = document.getElementById('testimonials-container');
  if (!container) return;

  container.innerHTML = EDUCSTARS_DATA.scoutTestimonials.map(t => `
    <div class="testimonial-card">
      <p class="testimonial-text">"${t.comment}"</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.avatar}</div>
        <div>
          <div class="author-name">${t.author}</div>
          <div class="author-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

let currentBlogCategory = 'all';
let currentBlogSearch = '';

function initBlogHub() {
  const categoryPills = document.querySelectorAll('.blog-category-pill');
  const searchInput = document.getElementById('blog-search-input');

  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentBlogCategory = pill.getAttribute('data-category');
      renderBlogGrid();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentBlogSearch = e.target.value.toLowerCase().trim();
      renderBlogGrid();
    });
  }

  renderBlogGrid();
}

function renderBlogGrid() {
  const container = document.getElementById('blog-grid');
  if (!container) return;

  let list = [...(EDUCSTARS_DATA.blogArticles || [])];

  if (currentBlogCategory !== 'all') {
    list = list.filter(a => a.category === currentBlogCategory);
  }

  if (currentBlogSearch) {
    list = list.filter(a =>
      a.title.toLowerCase().includes(currentBlogSearch) ||
      (a.excerpt && a.excerpt.toLowerCase().includes(currentBlogSearch)) ||
      a.author.toLowerCase().includes(currentBlogSearch)
    );
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-muted);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">📰</div>
        <h3>Aucun article trouvé</h3>
        <p style="margin-top: 0.5rem;">Modifiez votre recherche ou sélectionnez une autre catégorie.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(art => renderBlogCardHTML(art)).join('');
}

function renderBlogCardHTML(article) {
  return `
    <div class="blog-card" onclick="openArticleModal('${article.id}')">
      <div class="blog-image-wrapper">
        <img src="${article.image}" alt="${article.title}" loading="lazy">
        <span class="blog-category-badge" style="border-color: ${article.categoryColor};">${article.category}</span>
      </div>
      <div class="blog-card-body">
        <div class="blog-meta">
          <span>📅 ${article.date}</span>
          <span>⏱️ ${article.readTime}</span>
        </div>
        <h3 class="blog-title">${article.title}</h3>
        <p class="blog-summary">${article.excerpt}</p>
        <div class="blog-card-footer">
          <span class="blog-author">✍️ ${article.author}</span>
          <span class="blog-read-btn">Lire l'article ➔</span>
        </div>
      </div>
    </div>
  `;
}

function initFeaturedBlog() {
  const container = document.getElementById('featured-blog-grid');
  if (!container) return;

  const featured = (EDUCSTARS_DATA.blogArticles || []).slice(0, 3);
  container.innerHTML = featured.map(art => renderBlogCardHTML(art)).join('');
}

window.openArticleModal = function(articleId) {
  const article = (EDUCSTARS_DATA.blogArticles || []).find(a => a.id === articleId);
  if (!article) return;

  const modal = document.getElementById('scout-modal');
  const modalContent = document.getElementById('modal-talent-content');
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="modal-top-bar">
      <div class="modal-top-tag" style="color: ${article.categoryColor};">
        <span>📰</span> ${article.category} • <strong>EDUCSTARS Actus</strong>
      </div>
      <div class="modal-top-actions">
        <span class="badge badge-glow" style="font-size: 0.85rem;">
          📅 ${article.date}
        </span>
        <button class="modal-close-btn" onclick="document.getElementById('scout-modal').classList.remove('active')" aria-label="Fermer l'article">✕</button>
      </div>
    </div>

    <div class="article-modal-body">
      <h1 style="font-size: 1.85rem; line-height: 1.25; margin-bottom: 0.75rem; color: #fff;">
        ${article.title}
      </h1>
      <div style="font-size: 0.85rem; color: var(--color-cyan); margin-bottom: 1.5rem;">
        ✍️ Par <strong>${article.author}</strong> • Temps de lecture : ${article.readTime}
      </div>

      <img src="${article.image}" alt="${article.title}">

      <div>
        ${article.content}
      </div>

      <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border-glass); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <span style="font-size: 0.85rem; color: var(--text-muted);">📢 Partager cet article :</span>
        <div class="social-links">
          <a href="https://facebook.com/EducStars" target="_blank" class="social-icon-btn">f</a>
          <a href="https://instagram.com/EducStars" target="_blank" class="social-icon-btn">📸</a>
          <a href="https://linkedin.com/company/educstars" target="_blank" class="social-icon-btn">in</a>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
};

/* ==========================================================================
   8. SCOUT MODAL & INDICE NATIONAL DES TALENTS SCOLAIRES (INTS)
   ========================================================================== */
function initScoutModal() {
  const modal = document.getElementById('scout-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
      }
    });
  }
}

/* Dictionnaire de traduction & formatage en Français des métriques */
const STAT_LABELS_FR = {
  matches: "Matchs joués",
  goals: "Buts marqués",
  assists: "Passes décisives",
  manOfTheMatch: "Homme du match",
  cleanSheets: "Matchs sans but",
  saves: "Arrêts décisifs",
  shotsOnTarget: "Tirs cadrés",
  successfulPasses: "Passes réussies",
  recoveredBalls: "Ballons récupérés",
  interceptions: "Interceptions",
  tackles: "Tacles réussis",
  tacklesWon: "Tacles réussis",
  duelsWon: "Duels gagnés",
  foulsCommitted: "Fautes",
  yellowCards: "Cartons jaunes",
  redCards: "Cartons rouges",
  
  // Danse
  technicalGrade: "Note Technique",
  creativity: "Créativité",
  synchronization: "Synchronisation",
  presence: "Présence Scénique",
  musicality: "Musicalité & Rythme",
  originality: "Originalité",
  finalGrade: "Note Finale Jury",
  mvp: "Titres de MVP",
  battles: "Battles disputés",
  victories: "Victoires remportées",
  perfectScores: "Scores parfaits",
  publicScore: "Vote du public",
  juryGrade: "Note du jury",

  // Gaming
  defeats: "Défaites",
  winLossRatio: "Ratio V / D",
  averageScore: "Score Moyen",
  averageMatchTime: "Temps Moyen",
  nationalRank: "Rang National",
  winRate: "Taux de victoire",
  apm: "Actions / min (APM)",
  trophies: "Trophées remportés",
  perfects: "Rounds parfaits",
  mvpCount: "Titres de MVP"
};

function formatStatLabelFr(key) {
  return STAT_LABELS_FR[key] || key.replace(/([A-Z])/g, ' $1').trim();
}

window.openTalentModal = function(talentId) {
  const talent = EDUCSTARS_DATA.talents.find(t => t.id === talentId);
  if (!talent) return;

  const modal = document.getElementById('scout-modal');
  const modalContent = document.getElementById('modal-talent-content');
  if (!modal || !modalContent) return;

  const intsScore = talent.intsScore || talent.rating;
  const breakdown = talent.intsBreakdown || {};

  modalContent.innerHTML = `
    <!-- Top Bar with INTS Badge -->
    <div class="modal-top-bar">
      <div class="modal-top-tag">
        <span>⭐</span> Indice National des Talents Scolaires • <strong>${talent.poleName}</strong>
      </div>
      <div class="modal-top-actions">
        <div class="ints-modal-badge">
          <span class="ints-lbl">SCORE INTS</span>
          <span class="ints-val">${intsScore}<span>/100</span></span>
        </div>
        <button class="modal-close-btn" onclick="document.getElementById('scout-modal').classList.remove('active')" aria-label="Fermer la fiche">✕</button>
      </div>
    </div>

    <!-- Modal Layout -->
    <div class="modal-talent-grid">
      <!-- Left Column: Identity & Morphology Profile Card -->
      <div class="modal-left">
        <div class="modal-profile-card">
          <img src="${talent.photo}" alt="${talent.name}" class="modal-talent-photo">
          <h2 class="modal-talent-name">${talent.name} <span style="font-size: 1.1rem; color: var(--color-cyan);">("${talent.nickname}")</span></h2>
          <div class="modal-talent-sub">${talent.identity.position} • ${talent.age} ans</div>
          <div class="modal-talent-college">🏛️ ${talent.college} (${talent.city})</div>
          
          <div class="talent-distinction" style="margin: 0 auto 0.75rem;">
            🏆 ${talent.badge}
          </div>

          <!-- Section 1 : Fiche Morphologique & Identité -->
          <div class="modal-morpho-section">
            <div class="morpho-title">📋 Identité & Morphologie</div>
            <div class="morpho-grid">
              <div class="morpho-item"><span class="m-lbl">Sexe :</span> <strong>${talent.identity.gender === 'M' ? 'Masculin' : 'Féminin'}</strong></div>
              <div class="morpho-item"><span class="m-lbl">Classe :</span> <strong>${talent.identity.classLevel}</strong></div>
              <div class="morpho-item"><span class="m-lbl">Taille :</span> <strong>${talent.identity.heightCm} cm</strong></div>
              <div class="morpho-item"><span class="m-lbl">Poids :</span> <strong>${talent.identity.weightKg} kg</strong></div>
              <div class="morpho-item"><span class="m-lbl">Latéralité :</span> <strong>${talent.identity.dominantFoot || talent.identity.dominantHand}</strong></div>
              <div class="morpho-item"><span class="m-lbl">Quartier :</span> <strong>${talent.identity.neighborhood}</strong></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Navigation Tabs & INTS Deep-Dive -->
      <div class="modal-right">
        <!-- Modal Tabs Navigation -->
        <div class="modal-nav-tabs">
          <button class="modal-tab-btn active" onclick="switchModalTab('synthese')">📊 Synthèse</button>
          <button class="modal-tab-btn" onclick="switchModalTab('dimensions')">🎯 6 Dimensions</button>
          <button class="modal-tab-btn" onclick="switchModalTab('performance')">📈 Stats Terrain</button>
          <button class="modal-tab-btn" onclick="switchModalTab('scout')">🤝 Contact</button>
        </div>

        <!-- Tab 1 : Synthèse & Radar INTS -->
        <div class="modal-tab-pane active" id="tab-synthese">
          <div class="modal-radar-box">
            <div class="radar-header">
              <h3>📈 Radar Hexagonal des 6 Dimensions INTS</h3>
              <span style="font-size: 0.75rem; color: var(--color-cyan);">Norme Nationale /100</span>
            </div>
            <div class="radar-container">
              <canvas id="radarCanvas" width="340" height="260"></canvas>
            </div>
          </div>

          <!-- Score Breakdown Bars -->
          <div class="ints-breakdown-box">
            <div class="breakdown-title">⚖️ Poids des Dimensions dans le Score INTS</div>
            <div class="breakdown-bars">
              <div class="b-bar-item">
                <div class="b-head"><span>🏃 Profil Athlétique (Coeff 15%)</span><strong>${breakdown.physical || '13.5'}/15 pts</strong></div>
                <div class="b-progress"><div class="b-fill" style="width: ${(breakdown.physical/15)*100}%;"></div></div>
              </div>
              <div class="b-bar-item">
                <div class="b-head"><span>⚡ Profil Technique (Coeff 25%)</span><strong>${breakdown.technical || '22.5'}/25 pts</strong></div>
                <div class="b-progress"><div class="b-fill" style="width: ${(breakdown.technical/25)*100}%;"></div></div>
              </div>
              <div class="b-bar-item">
                <div class="b-head"><span>🧠 Profil Mental (Coeff 20%)</span><strong>${breakdown.mental || '18.8'}/20 pts</strong></div>
                <div class="b-progress"><div class="b-fill" style="width: ${(breakdown.mental/20)*100}%;"></div></div>
              </div>
              <div class="b-bar-item">
                <div class="b-head"><span>👁️ Profil Cognitif (Coeff 20%)</span><strong>${breakdown.cognitive || '18.6'}/20 pts</strong></div>
                <div class="b-progress"><div class="b-fill" style="width: ${(breakdown.cognitive/20)*100}%;"></div></div>
              </div>
              <div class="b-bar-item">
                <div class="b-head"><span>📈 Performance en Compétition (Coeff 20%)</span><strong>${breakdown.performance || '19.0'}/20 pts</strong></div>
                <div class="b-progress"><div class="b-fill" style="width: ${(breakdown.performance/20)*100}%;"></div></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Tab 2 : Grilles Détaillées des 6 Dimensions (/10) -->
        <div class="modal-tab-pane" id="tab-dimensions">
          <div class="dimensions-accordion">
            <!-- 1. Athlétique -->
            <div class="dimension-card">
              <div class="dim-header"><span>🏃 1. Profil Athlétique</span> <strong>Moyenne : ${talent.athleticProfile.average}/10</strong></div>
              <div class="dim-sub-grid">
                ${Object.entries(talent.athleticProfile).filter(([k]) => k !== 'average').map(([k, v]) => `
                  <div class="dim-row">
                    <span class="dim-lbl">${k.charAt(0).toUpperCase() + k.slice(1)}</span>
                    <div class="dim-bar"><div class="dim-fill" style="width: ${v*10}%;"></div></div>
                    <span class="dim-val">${v}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- 2. Technique -->
            <div class="dimension-card">
              <div class="dim-header"><span>⚡ 2. Profil Technique (${talent.poleName})</span> <strong>Moyenne : ${talent.technicalProfile.average}/10</strong></div>
              <div class="dim-sub-grid">
                ${Object.entries(talent.technicalProfile).filter(([k]) => k !== 'average').map(([k, v]) => `
                  <div class="dim-row">
                    <span class="dim-lbl">${k.charAt(0).toUpperCase() + k.slice(1)}</span>
                    <div class="dim-bar"><div class="dim-fill" style="width: ${v*10}%;"></div></div>
                    <span class="dim-val">${v}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- 3. Mental -->
            <div class="dimension-card">
              <div class="dim-header"><span>🧠 3. Profil Mental</span> <strong>Moyenne : ${talent.mentalProfile.average}/10</strong></div>
              <div class="dim-sub-grid">
                ${Object.entries(talent.mentalProfile).filter(([k]) => k !== 'average').map(([k, v]) => `
                  <div class="dim-row">
                    <span class="dim-lbl">${k.charAt(0).toUpperCase() + k.slice(1)}</span>
                    <div class="dim-bar"><div class="dim-fill" style="width: ${v*10}%;"></div></div>
                    <span class="dim-val">${v}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- 4. Cognitif -->
            <div class="dimension-card">
              <div class="dim-header"><span>👁️ 4. Profil Cognitif</span> <strong>Moyenne : ${talent.cognitiveProfile.average}/10</strong></div>
              <div class="dim-sub-grid">
                ${Object.entries(talent.cognitiveProfile).filter(([k]) => k !== 'average').map(([k, v]) => `
                  <div class="dim-row">
                    <span class="dim-lbl">${k.charAt(0).toUpperCase() + k.slice(1)}</span>
                    <div class="dim-bar"><div class="dim-fill" style="width: ${v*10}%;"></div></div>
                    <span class="dim-val">${v}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- 5. Comportemental -->
            <div class="dimension-card">
              <div class="dim-header"><span>🤝 5. Profil Comportemental</span> <strong>Moyenne : ${talent.behavioralProfile.average}/10</strong></div>
              <div class="dim-sub-grid">
                ${Object.entries(talent.behavioralProfile).filter(([k]) => k !== 'average').map(([k, v]) => `
                  <div class="dim-row">
                    <span class="dim-lbl">${k.charAt(0).toUpperCase() + k.slice(1)}</span>
                    <div class="dim-bar"><div class="dim-fill" style="width: ${v*10}%;"></div></div>
                    <span class="dim-val">${v}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Tab 3 : Statistiques Terrain -->
        <div class="modal-tab-pane" id="tab-performance">
          <div class="modal-stats-box">
            <div class="modal-stats-title">📊 Statistiques Officielles en Compétition</div>
            <div class="modal-stats-grid">
              ${Object.entries(talent.performanceStats).filter(([k]) => k !== 'performanceScore').map(([k, v]) => `
                <div class="modal-stat-pill">
                  <div class="val">${v}</div>
                  <div class="lbl">${formatStatLabelFr(k)}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Tab 4 : Rapport Scout & Contact -->
        <div class="modal-tab-pane" id="tab-scout">
          <div class="modal-scout-note-box">
            <h4>📝 Bilan Officiel de Détection</h4>
            <p>"${talent.scoutNotes}"</p>
          </div>

          <div class="scout-action-box">
            <div class="action-title">🤝 Intéressé par ce profil INTS ?</div>
            <p>
              Entrez directement en contact avec les encadreurs et la coordination EDUCSTARS pour planifier une détection, un essai en club ou un accompagnement.
            </p>
            <div class="scout-action-buttons" style="display: flex; gap: 0.75rem; width: 100%; flex-wrap: wrap;">
              <a href="https://wa.me/${(EDUCSTARS_DATA.contactConfig.directScoutPhone || '2290149034842').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Bonjour EDUCSTARS, je souhaite entrer en contact avec vous concernant le talent ${talent.name} (${talent.college} - ${talent.identity ? talent.identity.discipline : talent.poleName}).`)}" target="_blank" rel="noopener" class="btn btn-orange btn-sm" style="flex: 1; min-width: 180px; justify-content: center; text-align: center; gap: 0.4rem;">
                <span style="font-size: 1.1rem;">💬</span> WhatsApp (+229 01 49 03 48 42)
              </a>
              <a href="https://wa.me/${(EDUCSTARS_DATA.contactConfig.secondaryPhone || '2290151465868').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Bonjour EDUCSTARS, je souhaite entrer en contact avec vous concernant le talent ${talent.name} (${talent.college} - ${talent.identity ? talent.identity.discipline : talent.poleName}).`)}" target="_blank" rel="noopener" class="btn btn-glass btn-sm" style="flex: 1; min-width: 180px; justify-content: center; text-align: center; border-color: #25D366; color: #25D366; gap: 0.4rem;">
                <span style="font-size: 1.1rem;">💬</span> WhatsApp (+229 01 51 46 58 68)
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');

  setTimeout(() => {
    drawRadarChart({
      "Athlétique": talent.athleticProfile.average * 10,
      "Technique": talent.technicalProfile.average * 10,
      "Mental": talent.mentalProfile.average * 10,
      "Cognitif": talent.cognitiveProfile.average * 10,
      "Comportement": talent.behavioralProfile.average * 10,
      "Performance": talent.performanceStats.performanceScore * 10
    });
  }, 50);
};

window.switchModalTab = function(tabId) {
  const tabs = document.querySelectorAll('.modal-nav-tabs .modal-tab-btn');
  const panes = document.querySelectorAll('.modal-tab-pane');
  
  tabs.forEach(t => t.classList.remove('active'));
  panes.forEach(p => p.classList.remove('active'));

  const targetTab = Array.from(tabs).find(t => t.getAttribute('onclick').includes(tabId));
  const targetPane = document.getElementById('tab-' + tabId);

  if (targetTab) targetTab.classList.add('active');
  if (targetPane) targetPane.classList.add('active');

  if (tabId === 'synthese') {
    const talent = EDUCSTARS_DATA.talents.find(t => t.id === (window.currentModalTalentId || 'foot-1'));
    if (talent) {
      setTimeout(() => {
        drawRadarChart({
          "Athlétique": talent.athleticProfile.average * 10,
          "Technique": talent.technicalProfile.average * 10,
          "Mental": talent.mentalProfile.average * 10,
          "Cognitif": talent.cognitiveProfile.average * 10,
          "Comportement": talent.behavioralProfile.average * 10,
          "Performance": talent.performanceStats.performanceScore * 10
        });
      }, 30);
    }
  }
};

/* Custom 6-Dimension Radar Chart Drawing via Canvas */
function drawRadarChart(attributes) {
  const canvas = document.getElementById('radarCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(centerX, centerY) - 45;

  ctx.clearRect(0, 0, width, height);

  const keys = Object.keys(attributes);
  const total = keys.length;
  const angleSlice = (Math.PI * 2) / total;

  // Background grid polygons
  const levels = 4;
  for (let lvl = 1; lvl <= levels; lvl++) {
    const r = (radius / levels) * lvl;
    ctx.beginPath();
    for (let i = 0; i < total; i++) {
      const angle = i * angleSlice - Math.PI / 2;
      const x = centerX + Math.cos(angle) * r;
      const y = centerY + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Draw axis lines and labels
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 11px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let i = 0; i < total; i++) {
    const angle = i * angleSlice - Math.PI / 2;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(x, y);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.stroke();

    const labelRadius = radius + 22;
    const lx = centerX + Math.cos(angle) * labelRadius;
    const ly = centerY + Math.sin(angle) * labelRadius;
    ctx.fillStyle = "#00B4D8";
    ctx.fillText(keys[i], lx, ly);
  }

  // Plot talent stats polygon
  ctx.beginPath();
  for (let i = 0; i < total; i++) {
    const angle = i * angleSlice - Math.PI / 2;
    const value = attributes[keys[i]]; // out of 100
    const r = (value / 100) * radius;
    const x = centerX + Math.cos(angle) * r;
    const y = centerY + Math.sin(angle) * r;

    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = "rgba(0, 180, 216, 0.35)";
  ctx.fill();
  ctx.strokeStyle = "#00B4D8";
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Draw point markers
  for (let i = 0; i < total; i++) {
    const angle = i * angleSlice - Math.PI / 2;
    const value = attributes[keys[i]];
    const r = (value / 100) * radius;
    const x = centerX + Math.cos(angle) * r;
    const y = centerY + Math.sin(angle) * r;

    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#FF6D00";
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

/* ==========================================================================
   9. REGISTRATION & CONTACT FORM
   ========================================================================== */
function initRegistrationForm() {
  const form = document.getElementById('registration-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('reg-type').value;
    const name = document.getElementById('reg-name').value;

    showToast(`✅ Merci ${name} ! Votre demande pour [${type}] a bien été transmise à l'équipe EDUCSTARS.`);
    form.reset();
  });
}

function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4500);
}

/* ==========================================================================
   10. PWA & INSTALLATION POPUP
   ========================================================================== */
let deferredPrompt;
const installPopupHTML = `
  <div id="pwa-install-popup" style="position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); background: var(--bg-glass-card); border: 1px solid var(--color-cyan); padding: 1.5rem; border-radius: var(--radius-lg); z-index: 9999; width: 90%; max-width: 400px; box-shadow: 0 10px 30px rgba(0,0,0,0.8); backdrop-filter: blur(15px); display: none;">
    <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.2rem;">
      <img src="images/SAVE_20260818_011025.jpg" alt="EDUCSTARS Icon" style="width: 55px; height: 55px; border-radius: 12px; object-fit: cover; border: 1px solid var(--border-glass);">
      <div>
        <h4 style="color: white; margin: 0; font-size: 1.1rem;">Installer EDUCSTARS</h4>
        <p style="color: var(--text-muted); margin: 0; font-size: 0.85rem; margin-top: 0.2rem;">Ajoutez l'app sur votre écran d'accueil pour un accès rapide.</p>
      </div>
    </div>
    <div style="display: flex; gap: 0.75rem;">
      <button id="pwa-btn-close" class="btn btn-glass btn-sm" style="flex: 1; justify-content: center; border-color: rgba(255,255,255,0.2);">Plus tard</button>
      <button id="pwa-btn-install" class="btn btn-primary btn-sm" style="flex: 1; justify-content: center;">Installer</button>
    </div>
  </div>
`;

// Inject popup into DOM
document.body.insertAdjacentHTML('beforeend', installPopupHTML);

const pwaPopup = document.getElementById('pwa-install-popup');
const btnInstall = document.getElementById('pwa-btn-install');
const btnClose = document.getElementById('pwa-btn-close');

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').then((registration) => {
      console.log('ServiceWorker registration successful with scope: ', registration.scope);
    }, (err) => {
      console.log('ServiceWorker registration failed: ', err);
    });
  });
}

// Handle the install prompt
window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent Chrome 67 and earlier from automatically showing the prompt
  e.preventDefault();
  // Stash the event so it can be triggered later.
  deferredPrompt = e;
  
  // Check if we already showed it (using sessionStorage or localStorage to avoid spamming the user)
  if (!localStorage.getItem('pwaPromptDismissed')) {
    // Show the custom popup after a short delay
    setTimeout(() => {
      pwaPopup.style.display = 'block';
      // Simple fade-in animation
      pwaPopup.animate([
        { opacity: 0, transform: 'translate(-50%, 20px)' },
        { opacity: 1, transform: 'translate(-50%, 0)' }
      ], { duration: 300, fill: 'forwards', easing: 'ease-out' });
    }, 2000); // show 2 seconds after load
  }
});

btnInstall.addEventListener('click', async () => {
  pwaPopup.style.display = 'none';
  
  if (deferredPrompt) {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log('User response to the install prompt:', outcome);
    deferredPrompt = null;
  }
});

btnClose.addEventListener('click', () => {
  pwaPopup.style.display = 'none';
  localStorage.setItem('pwaPromptDismissed', 'true');
});

/* ==========================================================================
   11. GALAXY BACKGROUND & RISING STARS (PROPOSITION 3)
   ========================================================================== */
function initGalaxyBackground() {
  // Prevent duplicate canvases
  if (document.getElementById('galaxy-stars-canvas')) return;

  // Create canvas
  const canvas = document.createElement('canvas');
  canvas.id = 'galaxy-stars-canvas';
  document.body.prepend(canvas);

  // Optional subtle cosmic nebula overlay
  const nebula = document.createElement('div');
  nebula.className = 'cosmic-nebula';
  document.body.prepend(nebula);

  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  // Star color palette (EDUCSTARS theme colors)
  const starColors = [
    'rgba(255, 255, 255, ',   // Pure Diamond White
    'rgba(0, 240, 255, ',     // Electric Cyan
    'rgba(0, 180, 216, ',     // Neon Sky Blue
    'rgba(255, 158, 0, ',     // Warm Star Gold
    'rgba(255, 109, 0, '      // Bright Cosmic Orange
  ];

  // Generate continuous rising stars
  const STAR_COUNT = Math.min(Math.floor((width * height) / 11000), 120);
  const stars = [];

  class Star {
    constructor(initial = false) {
      this.reset(initial);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      // Start randomly across screen initially, or at bottom
      this.y = initial ? Math.random() * height : height + Math.random() * 50;
      this.radius = Math.random() * 1.8 + 0.5; // Star size
      this.baseSpeed = Math.random() * 0.55 + 0.25; // Gentle upward speed
      this.speed = this.baseSpeed * (this.radius / 1.2); // Parallax effect
      this.colorBase = starColors[Math.floor(Math.random() * starColors.length)];
      this.alpha = Math.random() * 0.65 + 0.25;
      this.twinkleSpeed = Math.random() * 0.02 + 0.008;
      this.twinkleFactor = Math.random() * Math.PI * 2;
      this.isCrossStar = this.radius > 1.8 && Math.random() > 0.5; // Big star with 4-point sparkle
    }

    update() {
      // Float upward towards the sky
      this.y -= this.speed;
      this.twinkleFactor += this.twinkleSpeed;

      // Reset when reaching top
      if (this.y < -30) {
        this.reset(false);
      }
    }

    draw() {
      const currentAlpha = Math.max(0.1, Math.min(1, this.alpha + Math.sin(this.twinkleFactor) * 0.3));
      ctx.fillStyle = this.colorBase + currentAlpha + ')';

      // Soft glow around star
      if (this.radius > 1.2) {
        ctx.shadowBlur = this.radius * 6;
        ctx.shadowColor = this.colorBase + '0.9)';
      } else {
        ctx.shadowBlur = 0;
      }

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();

      // Delicate 4-point cross flare for larger stellar diamonds
      if (this.isCrossStar) {
        ctx.strokeStyle = this.colorBase + (currentAlpha * 0.6) + ')';
        ctx.lineWidth = 0.75;
        const flareLength = this.radius * 4;

        ctx.beginPath();
        ctx.moveTo(this.x - flareLength, this.y);
        ctx.lineTo(this.x + flareLength, this.y);
        ctx.moveTo(this.x, this.y - flareLength);
        ctx.lineTo(this.x, this.y + flareLength);
        ctx.stroke();
      }

      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push(new Star(true));
  }

  // Rising shooting star (Étoile filante montante)
  let shootingStar = null;
  let nextShootingStarTime = Date.now() + 3000;

  class ShootingStar {
    constructor() {
      // Launch from lower half towards top
      this.x = Math.random() * (width * 0.8) + (width * 0.1);
      this.y = height * (0.6 + Math.random() * 0.35);
      // Ascending angle (upwards and slightly left or right)
      this.angle = -Math.PI / 3 - (Math.random() * 0.4 - 0.2); 
      this.speed = Math.random() * 7 + 8;
      this.length = Math.random() * 80 + 70;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.012;
      this.color = Math.random() > 0.4 ? '#00f0ff' : '#ff9e00'; // Cyan or Gold trail
    }

    update() {
      this.x += Math.cos(this.angle) * this.speed;
      this.y += Math.sin(this.angle) * this.speed;
      this.alpha -= this.decay;
    }

    draw() {
      if (this.alpha <= 0) return;
      const tailX = this.x - Math.cos(this.angle) * this.length;
      const tailY = this.y - Math.sin(this.angle) * this.length;

      const gradient = ctx.createLinearGradient(tailX, tailY, this.x, this.y);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0)');
      gradient.addColorStop(0.7, this.color === '#00f0ff' ? 'rgba(0, 240, 255, ' + (this.alpha * 0.6) + ')' : 'rgba(255, 158, 0, ' + (this.alpha * 0.6) + ')');
      gradient.addColorStop(1, 'rgba(255, 255, 255, ' + this.alpha + ')');

      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(this.x, this.y);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2.2;
      ctx.shadowBlur = 14;
      ctx.shadowColor = this.color;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Bright head spark
      ctx.beginPath();
      ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
  }

  // Animation Loop (60 FPS, ultra fluide & non-bloquant)
  function animateGalaxy() {
    ctx.clearRect(0, 0, width, height);

    // Update & draw rising stars
    for (let i = 0; i < stars.length; i++) {
      stars[i].update();
      stars[i].draw();
    }

    // Handle rising shooting stars
    const now = Date.now();
    if (!shootingStar && now > nextShootingStarTime) {
      shootingStar = new ShootingStar();
      nextShootingStarTime = now + Math.random() * 5000 + 4000; // Every 4 to 9 seconds
    }

    if (shootingStar) {
      shootingStar.update();
      shootingStar.draw();
      if (shootingStar.alpha <= 0 || shootingStar.y < -100) {
        shootingStar = null;
      }
    }

    requestAnimationFrame(animateGalaxy);
  }

  animateGalaxy();
}
