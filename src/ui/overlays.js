import { resolvePhotoUrl, DEFAULT_CONFIG } from '../data/config.js';
import { LANDMARKS, SIDE_QUESTS } from '../world/islandLayout.js';

export class OverlayManager {
  constructor() {
    this.root = document.getElementById('modal-root');
    this.card = document.getElementById('modal-card');
    this.onClose = null;
    this.prevFocus = null;
    this.typeTimer = null;
    this.quizTimer = null;
    this.root.addEventListener('click', (e) => {
      if (e.target === this.root) this.close();
    });
  }

  isOpen() {
    return !this.root.classList.contains('hidden');
  }

  open(html, { onClose = null, wide = false, bare = false } = {}) {
    clearInterval(this.typeTimer);
    clearTimeout(this.quizTimer);
    this.prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.onClose = onClose;
    this.card.style.width = wide ? 'min(94vw, 680px)' : 'min(94vw, 540px)';
    this.card.classList.toggle('is-bare', bare);
    if (bare) {
      this.card.style.background = 'transparent';
      this.card.style.padding = '0';
      this.card.style.boxShadow = 'none';
      this.card.style.overflow = 'visible';
      this.card.innerHTML = html;
    } else {
      this.card.style.background = '';
      this.card.style.padding = '';
      this.card.style.boxShadow = '';
      this.card.style.overflow = '';
      this.card.innerHTML = `<button class="close-x" type="button" aria-label="Close">✕</button>${html}`;
      this.card.querySelector('.close-x').addEventListener('click', () => this.close());
    }
    this.root.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }

  close() {
    if (!this.isOpen()) return;
    clearInterval(this.typeTimer);
    clearTimeout(this.quizTimer);
    this.root.classList.add('hidden');
    this.root.classList.remove('quiz-docked');
    document.body.classList.remove('modal-open');
    this.card.classList.remove('quiz-bar');
    const cb = this.onClose;
    this.onClose = null;
    const back = this.prevFocus;
    this.prevFocus = null;
    if (back && typeof back.focus === 'function') back.focus();
    if (cb) cb();
  }

  // Standalone tilted white Polaroid floating over the world (exact match to frame_04/15!)
  showPhoto(photo, idx, onClose, onLove = null) {
    const url = resolvePhotoUrl(photo, idx);
    this.open(`
      <figure class="polaroid polaroid-bare" style="margin:0 auto;">
        <img src="${url}" alt="${escapeHtml(photo.title)}" />
        <figcaption class="polaroid-foot">
          <span class="polaroid-cap">${escapeHtml(photo.title)}${photo.caption ? ` — ${escapeHtml(photo.caption)}` : ''}</span>
          <button class="polaroid-heart" type="button" data-love aria-label="Love this memory" aria-pressed="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7-4.5-9-9.1C1.4 7.7 3.7 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.3 0 5.6 3.2 4 6.9-2 4.6-9 9.1-9 9.1z"/></svg>
          </button>
        </figcaption>
      </figure>
    `, { onClose, bare: true });
    const heartBtn = this.card.querySelector('[data-love]');
    heartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (onLove) onLove();
      heartBtn.classList.add('loved');
      heartBtn.setAttribute('aria-pressed', 'true');
      heartBtn.disabled = true;
    });
    this.card.querySelector('.polaroid-bare').addEventListener('click', () => this.close());
  }

  // Classic Red & Blue Striped Airmail Letter Card with Typewriter Reveal (exact match to step_491!)
  showLetter({ title, body, from = '', buttonText = 'Close letter', onClose }) {
    this.open(`
      <div class="airmail-card" id="airmail-tap" style="cursor:pointer;">
        <div class="airmail-inner">
          <h2 class="ay-display">${escapeHtml(title)}</h2>
          <div class="airmail-body" id="airmail-body"></div>
          ${from ? `<div class="letter-sign" id="airmail-sign" style="opacity:0;transition:opacity 0.4s;">— ${escapeHtml(from)}</div>` : ''}
        </div>
      </div>
      <div class="modal-actions">
        <span id="airmail-hint" style="color:rgba(255,248,230,0.88);font-weight:800;font-size:0.9rem;">Tap to finish writing</span>
        <button class="ay-btn hidden" type="button" data-ok>${escapeHtml(buttonText)}</button>
      </div>
    `, { onClose, bare: true });

    const bodyEl = this.card.querySelector('#airmail-body');
    const signEl = this.card.querySelector('#airmail-sign');
    const hintEl = this.card.querySelector('#airmail-hint');
    const okBtn = this.card.querySelector('[data-ok]');
    const full = String(body);
    let pos = 0;
    let finished = false;

    const finishWriting = () => {
      if (finished) return;
      finished = true;
      clearInterval(this.typeTimer);
      bodyEl.textContent = full;
      if (signEl) signEl.style.opacity = '1';
      hintEl.classList.add('hidden');
      okBtn.classList.remove('hidden');
    };

    this.typeTimer = setInterval(() => {
      pos += 2;
      if (pos >= full.length) finishWriting();
      else bodyEl.textContent = full.slice(0, pos);
    }, 34);

    this.card.querySelector('#airmail-tap').addEventListener('click', () => {
      if (!finished) finishWriting();
      else this.close();
    });
    okBtn.addEventListener('click', () => this.close());
  }

  // Slim horizontal airmail memory card for fallen stars (exact match to frame_07/12!)
  showMessage({ title, body, buttonText = 'Lovely', onClose }) {
    this.open(`
      <div class="airmail-card airmail-slim" id="airmail-msg" style="cursor:pointer;">
        <div class="airmail-inner">
          <h2 class="ay-display">${escapeHtml(title)}</h2>
          <div class="airmail-body" style="min-height:40px;">${escapeHtml(body)}</div>
          <div class="modal-actions" style="margin-top:10px;">
            <button class="ay-btn" type="button" data-ok>${escapeHtml(buttonText)}</button>
          </div>
        </div>
      </div>
    `, { onClose, bare: true });
    this.card.querySelector('[data-ok]').addEventListener('click', () => this.close());
  }

  showPrompt({ title, placeholder, buttonText, suggestions = [], maxLength = 32, onSubmit }) {
    const chips = suggestions
      .map((s) => `<button type="button" class="ay-chip" data-chip="${escapeHtml(s)}">${escapeHtml(s)}</button>`)
      .join('');
    this.open(`
      <h2>${escapeHtml(title)}</h2>
      <form id="prompt-form" class="prompt-row">
        <input id="prompt-input" class="prompt-input" type="text" maxlength="${maxLength}" placeholder="${escapeHtml(placeholder)}" autofocus />
        <button class="ay-btn berry" type="submit" style="white-space:nowrap;">${escapeHtml(buttonText)}</button>
      </form>
      <div class="chips-row">${chips}</div>
    `);
    const input = this.card.querySelector('#prompt-input');
    this.card.querySelectorAll('[data-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        input.value = btn.dataset.chip;
        input.focus();
      });
    });
    this.card.querySelector('#prompt-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input.value.trim();
      if (!val) return;
      this.close();
      onSubmit(val);
    });
  }

  showQuiz(cfg, onComplete, onCancel = null) {
    let idx = 0;
    const qs = cfg.quizQuestions;
    const render = () => {
      const item = qs[idx];
      this.card.innerHTML = `
        <button class="close-x" type="button" aria-label="Close">✕</button>
        <div class="quiz-progress">${idx + 1} of ${qs.length}</div>
        <div class="quiz-q">${escapeHtml(item.q)}</div>
        <div class="quiz-choices">
          <button class="quiz-choice choice-a" type="button" data-pick="A">${escapeHtml(cfg.senderName)}</button>
          <button class="quiz-choice choice-b" type="button" data-pick="B">${escapeHtml(cfg.recipientName)}</button>
        </div>
        <div id="quiz-note" class="wish-pop-note"></div>
      `;
      this.card.querySelector('.close-x').addEventListener('click', () => this.close());
      this.card.querySelectorAll('.quiz-choice').forEach((btn) => {
        btn.addEventListener('click', () => {
          clearTimeout(this.quizTimer);
          this.card.querySelector('#quiz-note').textContent = `💖 ${item.note || 'Cute answer!'}`;
          this.quizTimer = setTimeout(() => {
            if (!this.isOpen()) return;
            idx++;
            if (idx < qs.length) render();
            else {
              this.onClose = null;
              this.close();
              onComplete();
            }
          }, 950);
        });
      });
    };
    this.root.classList.add('quiz-docked');
    this.card.classList.remove('is-bare');
    this.card.classList.add('quiz-bar');
    this.card.style.background = '';
    this.card.style.padding = '';
    this.card.style.boxShadow = '';
    this.card.style.overflow = '';
    this.root.classList.remove('hidden');
    document.body.classList.add('modal-open');
    this.onClose = () => {
      this.root.classList.remove('quiz-docked');
      document.body.classList.remove('modal-open');
      this.card.classList.remove('quiz-bar');
      if (onCancel) onCancel();
    };
    render();
  }

  showBalloonGame(cfg, onPop, onComplete) {
    const wishes = cfg.wishes.length ? cfg.wishes : DEFAULT_CONFIG.wishes;
    let popped = 0;
    const total = Math.min(8, wishes.length);
    const colors = ['#ff6b8b', '#ffd166', '#72efdd', '#b8a1ff', '#ff9f68', '#f87171', '#60a5fa', '#fbbf24'];
    const balloonsHtml = Array.from({ length: total }, (_, i) => {
      const left = 10 + ((i * 23) % 76);
      const top = 16 + ((i * 31) % 58);
      return `<button type="button" class="pop-balloon" data-i="${i}" style="left:${left}%;top:${top}%;background:${colors[i % colors.length]};">✨</button>`;
    }).join('');

    this.open(`
      <h2>Pop the Wish Balloons!</h2>
      <p style="text-align:center;margin:0;color:#5a607a;font-weight:700;">Tap each balloon to reveal a New Year wish (<span id="pop-count">0</span>/${total})</p>
      <div class="balloon-arena">${balloonsHtml}</div>
      <div id="wish-note" class="wish-pop-note"></div>
    `);

    this.card.querySelectorAll('.pop-balloon').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.i);
        btn.style.transform = 'scale(1.5)';
        btn.style.opacity = '0';
        btn.disabled = true;
        setTimeout(() => btn.remove(), 140);
        popped++;
        this.card.querySelector('#pop-count').textContent = String(popped);
        this.card.querySelector('#wish-note').textContent = `“${wishes[i % wishes.length]}”`;
        onPop();
        if (popped >= total) {
          setTimeout(() => {
            this.close();
            onComplete();
          }, 950);
        }
      });
    });
  }

  showPhotoBoothSnapshot(cfg, canvasEl, onClose = null) {
    this.open(`
      <h2 style="font-size:clamp(1.25rem,3vw,1.62rem);white-space:nowrap;">That One Goes on the Fridge!</h2>
      <div class="polaroid" style="margin:0;">
        <canvas id="snap-out" class="snapshot-canvas" width="900" height="620"></canvas>
        <figcaption>${escapeHtml(cfg.senderName)} &amp; ${escapeHtml(cfg.recipientName)} · New Year’s Eve ${cfg.year - 1} ✨</figcaption>
      </div>
      <div class="modal-actions">
        <button class="ay-btn" type="button" id="dl-snap">Download Snapshot</button>
        <button class="ay-btn soft" type="button" data-ok>Done</button>
      </div>
    `, { onClose });
    const out = this.card.querySelector('#snap-out');
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#070d2b';
    ctx.fillRect(0, 0, out.width, out.height);
    const aspect = canvasEl.width / Math.max(1, canvasEl.height);
    let dw = out.width;
    let dh = dw / aspect;
    if (dh < out.height) { dh = out.height; dw = dh * aspect; }
    ctx.drawImage(canvasEl, (out.width - dw) / 2, (out.height - dh) / 2, dw, dh);
    ctx.strokeStyle = 'rgba(240,207,133,0.9)';
    ctx.lineWidth = 14;
    ctx.strokeRect(18, 18, out.width - 36, out.height - 36);
    ctx.fillStyle = 'rgba(7,13,43,0.62)';
    ctx.fillRect(18, out.height - 96, out.width - 36, 78);
    ctx.fillStyle = '#fff5d8';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${cfg.senderName} & ${cfg.recipientName}  ·  Happy New Year ${cfg.year} 🎆`, out.width / 2, out.height - 46);

    this.card.querySelector('#dl-snap').addEventListener('click', () => {
      const a = document.createElement('a');
      a.download = `new-year-${cfg.year}-snapshot.png`;
      a.href = out.toDataURL('image/png');
      a.click();
    });
    this.card.querySelector('[data-ok]').addEventListener('click', () => this.close());
  }

  showQuests(completedSet) {
    const rows = SIDE_QUESTS.map((q) => {
      const done = completedSet.has(q.id);
      return `<div class="quest-row ${done ? 'done' : ''}"><span>${q.icon} ${escapeHtml(q.label)}</span><span>${done ? '✓' : '○'}</span></div>`;
    }).join('');
    this.open(`
      <h2>Explore Together</h2>
      <p style="text-align:center;color:#5a607a;margin:0 0 14px;font-weight:700;">Little moments scattered around our island</p>
      <div class="quest-group">${rows}</div>
      <div class="modal-actions"><button class="ay-btn soft" type="button" data-ok>Keep playing</button></div>
    `);
    this.card.querySelector('[data-ok]').addEventListener('click', () => this.close());
  }

  showMap(playerPos, targetPos, onTeleport) {
    const toPct = (x, z) => ({
      left: 50 + (x / 39) * 44,
      top: 50 + (z / 39) * 44,
    });
    const pins = LANDMARKS.map((lm) => {
      const p = toPct(lm.x, lm.z);
      const isTarget = targetPos && Math.hypot(lm.x - targetPos[0], lm.z - targetPos[2]) < 4;
      return `<button type="button" class="map-pin ${isTarget ? 'target' : ''}" data-x="${lm.x}" data-z="${lm.z}" style="left:${p.left}%;top:${p.top}%;" title="${escapeHtml(lm.label)}">${lm.icon}</button>`;
    }).join('');
    const pp = toPct(playerPos.x, playerPos.z);
    this.open(`
      <h2>Island Map</h2>
      <div class="island-map-wrap">
        <div class="map-island"></div>
        ${pins}
        <div class="map-pin player" style="left:${pp.left}%;top:${pp.top}%;" title="You are here"></div>
      </div>
      <div class="map-legend">Tap any landmark icon to stroll right over! Pink dot = You · Gold glow = Next story stop</div>
    `);
    this.card.querySelectorAll('[data-x]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const x = Number(btn.dataset.x);
        const z = Number(btn.dataset.z);
        this.close();
        onTeleport(x, z);
      });
    });
  }

  showCustomizer(cfg, { onSave, onReset }) {
    let draft = structuredClone(cfg);
    let activeTab = 'names';

    const render = () => {
      let bodyHtml = '';
      if (activeTab === 'names') {
        bodyHtml = `
          <div class="custom-field"><label>Your Name (Partner A)</label><input class="custom-input" id="c-sender" value="${escapeHtml(draft.senderName)}" /></div>
          <div class="custom-field"><label>Girlfriend’s Name (Partner B)</label><input class="custom-input" id="c-recip" value="${escapeHtml(draft.recipientName)}" /></div>
          <div class="custom-field"><label>Subtitle on Landing Screen</label><input class="custom-input" id="c-sub" value="${escapeHtml(draft.subtitle)}" /></div>
          <div class="custom-field"><label>New Year</label><input class="custom-input" id="c-year" type="number" value="${draft.year}" /></div>
          <div class="photo-grid">
            <div class="custom-field"><label>Your Hoodie Color</label><input type="color" id="c-colA" value="${draft.lookA.shirt}" style="width:100%;height:38px;border:0;border-radius:10px;cursor:pointer;" /></div>
            <div class="custom-field"><label>Her Coat Color</label><input type="color" id="c-colB" value="${draft.lookB.shirt}" style="width:100%;height:38px;border:0;border-radius:10px;cursor:pointer;" /></div>
          </div>
        `;
      } else if (activeTab === 'letters') {
        bodyHtml = `
          <div class="custom-field"><label>Love Letter on the Pier</label><textarea class="custom-textarea" id="c-letter" rows="6">${escapeHtml(draft.letter)}</textarea></div>
          <div class="custom-field"><label>Final Midnight Airmail Message</label><textarea class="custom-textarea" id="c-final" rows="5">${escapeHtml(draft.finalMessage)}</textarea></div>
        `;
      } else if (activeTab === 'stars') {
        bodyHtml = draft.starMemories
          .map((m, i) => `<div class="custom-field"><label>⭐ Star ${i + 1} Memory</label><input class="custom-input" data-star="${i}" value="${escapeHtml(m)}" /></div>`)
          .join('');
      } else if (activeTab === 'photos') {
        bodyHtml = `<p style="font-size:0.84rem;color:#5a607a;margin:0 0 10px;text-align:center;">Upload real photos — they appear on Memory Lane, the Clock Tower disco ball, AND the giant Midnight Photo Heart! 💖</p>
        <div class="photo-grid">
          ${draft.photos.map((p, i) => `
            <div class="photo-slot">
              <img src="${resolvePhotoUrl(p, i)}" alt="Memory ${i + 1}" />
              <input class="custom-input" style="padding:6px 8px;font-size:0.82rem;" data-ptitle="${i}" value="${escapeHtml(p.title)}" placeholder="Title" />
              <input class="custom-input" style="padding:6px 8px;font-size:0.8rem;" data-pcap="${i}" value="${escapeHtml(p.caption)}" placeholder="Caption" />
              <input type="file" accept="image/*" data-pfile="${i}" style="font-size:0.74rem;" />
            </div>
          `).join('')}
        </div>`;
      }

      this.card.innerHTML = `
        <button class="close-x" type="button" aria-label="Close">✕</button>
        <h2>Customize for Us 💖</h2>
        <div class="custom-tabs">
          <button type="button" class="custom-tab ${activeTab === 'names' ? 'active' : ''}" data-tab="names">Names &amp; Outfits</button>
          <button type="button" class="custom-tab ${activeTab === 'photos' ? 'active' : ''}" data-tab="photos">Photos (10)</button>
          <button type="button" class="custom-tab ${activeTab === 'letters' ? 'active' : ''}" data-tab="letters">Letters</button>
          <button type="button" class="custom-tab ${activeTab === 'stars' ? 'active' : ''}" data-tab="stars">5 Star Memories</button>
        </div>
        ${bodyHtml}
        <div class="modal-actions">
          <button type="button" class="ay-btn" id="c-save">Save &amp; Apply</button>
          <button type="button" class="ay-btn soft" id="c-export">Export JSON</button>
          <button type="button" class="ay-later" id="c-reset" style="color:#8b2635;">Reset defaults</button>
        </div>
      `;

      const sync = () => {
        if (activeTab === 'names') {
          draft.senderName = this.card.querySelector('#c-sender').value.trim() || 'Shubham';
          draft.recipientName = this.card.querySelector('#c-recip').value.trim() || 'My Love';
          draft.subtitle = this.card.querySelector('#c-sub').value.trim();
          draft.year = Number(this.card.querySelector('#c-year').value) || 2027;
          draft.lookA.shirt = this.card.querySelector('#c-colA').value;
          draft.lookB.shirt = this.card.querySelector('#c-colB').value;
        } else if (activeTab === 'letters') {
          draft.letter = this.card.querySelector('#c-letter').value;
          draft.finalMessage = this.card.querySelector('#c-final').value;
        } else if (activeTab === 'stars') {
          this.card.querySelectorAll('[data-star]').forEach((el) => {
            draft.starMemories[Number(el.dataset.star)] = el.value;
          });
        } else if (activeTab === 'photos') {
          this.card.querySelectorAll('[data-ptitle]').forEach((el) => { draft.photos[Number(el.dataset.ptitle)].title = el.value; });
          this.card.querySelectorAll('[data-pcap]').forEach((el) => { draft.photos[Number(el.dataset.pcap)].caption = el.value; });
        }
      };

      this.card.querySelector('.close-x').addEventListener('click', () => this.close());
      this.card.querySelectorAll('[data-tab]').forEach((tb) => {
        tb.addEventListener('click', () => { sync(); activeTab = tb.dataset.tab; render(); });
      });
      this.card.querySelectorAll('[data-pfile]').forEach((inp) => {
        inp.addEventListener('change', (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const idx = Number(inp.dataset.pfile);
          const reader = new FileReader();
          reader.onload = () => {
            const img = new Image();
            img.onload = () => {
              const c = document.createElement('canvas');
              const max = 520;
              const scale = Math.min(1, max / Math.max(img.width, img.height));
              c.width = Math.round(img.width * scale);
              c.height = Math.round(img.height * scale);
              c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
              draft.photos[idx].url = c.toDataURL('image/jpeg', 0.82);
              sync();
              render();
            };
            img.src = reader.result;
          };
          reader.readAsDataURL(file);
        });
      });
      this.card.querySelector('#c-save').addEventListener('click', () => { sync(); onSave(draft); this.close(); });
      this.card.querySelector('#c-export').addEventListener('click', () => {
        sync();
        const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.download = 'our-new-year-island-config.json';
        a.href = URL.createObjectURL(blob);
        a.click();
      });
      this.card.querySelector('#c-reset').addEventListener('click', () => { onReset(); this.close(); });
    };

    this.card.classList.remove('is-bare');
    this.card.style.background = '';
    this.card.style.padding = '';
    this.card.style.boxShadow = '';
    this.card.style.overflow = '';
    this.card.style.width = 'min(95vw, 650px)';
    this.root.classList.remove('hidden');
    document.body.classList.add('modal-open');
    this.onClose = null;
    render();
  }
}

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (m) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]
  ));
}
