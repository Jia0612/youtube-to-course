/**
 * CODEBASE-TO-COURSE — COMPLETE JS ENGINE
 * Copy this file verbatim into the course output directory.
 * Never regenerate it. It handles all interactivity generically.
 *
 * Engines included:
 *  - Navigation & progress bar
 *  - Scroll-triggered reveal animations
 *  - Keyboard navigation
 *  - Glossary tooltips
 *  - Quiz (multiple-choice & scenario)
 *  - Drag-and-drop matching
 *  - Group chat animation
 *  - Data flow / message flow animation
 *  - Architecture diagram
 *  - "Spot the bug" challenge
 *  - Layer toggle
 */
(function () {
  'use strict';

  /* ── HELPERS ──────────────────────────────────────────────── */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  /* ── NAVIGATION & PROGRESS BAR ────────────────────────────── */
  const progressBar = $('#progress-bar');
  const navDots     = $$('.nav-dot');
  const modules     = $$('.module');

  function updateProgress() {
    if (!progressBar) return;
    const scrollTop    = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct          = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
    progressBar.setAttribute('aria-valuenow', Math.round(pct));
    updateNavDots();
  }

  function updateNavDots() {
    const scrollMid = window.scrollY + window.innerHeight / 2;
    modules.forEach((mod, i) => {
      const dot = navDots[i];
      if (!dot) return;
      const top    = mod.offsetTop;
      const bottom = top + mod.offsetHeight;
      if (scrollMid >= top && scrollMid < bottom) {
        dot.classList.add('active');
        dot.classList.remove('visited');
      } else if (window.scrollY + window.innerHeight > top) {
        dot.classList.remove('active');
        dot.classList.add('visited');
      } else {
        dot.classList.remove('active', 'visited');
      }
    });
  }

  window.addEventListener('scroll', () => requestAnimationFrame(updateProgress), { passive: true });
  updateProgress();

  // Nav dot click → scroll to module
  navDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const target = $('#' + dot.dataset.target);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ── KEYBOARD NAVIGATION ───────────────────────────────────── */
  function currentModuleIndex() {
    const scrollMid = window.scrollY + window.innerHeight / 2;
    for (let i = 0; i < modules.length; i++) {
      const top    = modules[i].offsetTop;
      const bottom = top + modules[i].offsetHeight;
      if (scrollMid >= top && scrollMid < bottom) return i;
    }
    return 0;
  }

  document.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      const next = modules[currentModuleIndex() + 1];
      if (next) { next.scrollIntoView({ behavior: 'smooth' }); e.preventDefault(); }
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      const prev = modules[currentModuleIndex() - 1];
      if (prev) { prev.scrollIntoView({ behavior: 'smooth' }); e.preventDefault(); }
    }
  });

  /* ── SCROLL-TRIGGERED REVEAL ───────────────────────────────── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  $$('.animate-in').forEach(el => revealObserver.observe(el));

  // Stagger children
  $$('.stagger-children').forEach(parent => {
    Array.from(parent.children).forEach((child, i) => {
      child.style.setProperty('--stagger-index', i);
    });
  });

  /* ── GLOSSARY TOOLTIPS ─────────────────────────────────────── */
  let activeTooltip = null;

  function positionTooltip(term, tip) {
    const rect     = term.getBoundingClientRect();
    const tipWidth = Math.min(320, Math.max(200, window.innerWidth * 0.8));
    let left = rect.left + rect.width / 2 - tipWidth / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - tipWidth - 8));
    tip.style.left  = left + 'px';
    tip.style.width = tipWidth + 'px';
    document.body.appendChild(tip);
    const tipHeight = tip.offsetHeight;
    if (rect.top - tipHeight - 12 < 0) {
      tip.style.top = (rect.bottom + 8) + 'px';
      tip.classList.add('flip');
    } else {
      tip.style.top = (rect.top - tipHeight - 8) + 'px';
      tip.classList.remove('flip');
    }
  }

  function showTooltip(term, tip) {
    if (activeTooltip && activeTooltip !== tip) {
      activeTooltip.classList.remove('visible');
      activeTooltip.remove();
    }
    positionTooltip(term, tip);
    requestAnimationFrame(() => tip.classList.add('visible'));
    activeTooltip = tip;
  }

  function hideTooltip(tip) {
    tip.classList.remove('visible');
    setTimeout(() => { if (!tip.classList.contains('visible')) tip.remove(); }, 150);
    if (activeTooltip === tip) activeTooltip = null;
  }

  $$('.term').forEach(term => {
    const tip = document.createElement('span');
    tip.className = 'term-tooltip';
    tip.textContent = term.dataset.definition;

    term.addEventListener('mouseenter', () => showTooltip(term, tip));
    term.addEventListener('mouseleave', () => hideTooltip(tip));
    term.addEventListener('click', e => {
      e.stopPropagation();
      tip.classList.contains('visible') ? hideTooltip(tip) : showTooltip(term, tip);
    });
  });

  document.addEventListener('click', () => {
    if (activeTooltip) { activeTooltip.classList.remove('visible'); activeTooltip.remove(); activeTooltip = null; }
  });

  /* ── QUIZ ENGINE ───────────────────────────────────────────── */
  window.selectOption = function (btn) {
    const block = btn.closest('.quiz-question-block');
    $$('.quiz-option', block).forEach(o => o.classList.remove('selected'));
    btn.classList.add('selected');
  };

  window.checkQuiz = function (containerId) {
    const container = $('#' + containerId);
    if (!container) return;
    $$('.quiz-question-block', container).forEach(q => {
      const selected  = $('.quiz-option.selected', q);
      const feedback  = $('.quiz-feedback', q);
      const correct   = q.dataset.correct;
      const rightExp  = q.dataset.explanationRight  || '';
      const wrongExp  = q.dataset.explanationWrong  || '';

      if (!selected) {
        feedback.textContent = 'Pick an answer first!';
        feedback.className = 'quiz-feedback show warning';
        return;
      }
      $$('.quiz-option', q).forEach(o => o.disabled = true);

      if (selected.dataset.value === correct) {
        selected.classList.add('correct');
        feedback.innerHTML = '<strong>Exactly!</strong> ' + rightExp;
        feedback.className = 'quiz-feedback show success';
      } else {
        selected.classList.add('incorrect');
        const correctBtn = $(`.quiz-option[data-value="${correct}"]`, q);
        if (correctBtn) correctBtn.classList.add('correct');
        feedback.innerHTML = '<strong>Not quite.</strong> ' + wrongExp;
        feedback.className = 'quiz-feedback show error';
      }
    });
  };

  window.resetQuiz = function (containerId) {
    const container = $('#' + containerId);
    if (!container) return;
    $$('.quiz-option', container).forEach(o => {
      o.classList.remove('selected', 'correct', 'incorrect');
      o.disabled = false;
    });
    $$('.quiz-feedback', container).forEach(f => { f.className = 'quiz-feedback'; f.textContent = ''; });
  };

  /* ── DRAG-AND-DROP ENGINE ──────────────────────────────────── */
  function initDnD(containerEl) {
    if (!containerEl) return;
    const chips = $$('.dnd-chip', containerEl);
    const zones = $$('.dnd-zone', containerEl);

    // Mouse (HTML5 Drag API)
    chips.forEach(chip => {
      chip.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', chip.dataset.answer);
        chip.classList.add('dragging');
      });
      chip.addEventListener('dragend', () => chip.classList.remove('dragging'));
    });

    zones.forEach(zone => {
      const target = $('.dnd-zone-target', zone);
      if (!target) return;
      target.addEventListener('dragover',  e => { e.preventDefault(); target.classList.add('drag-over'); });
      target.addEventListener('dragleave', ()  => target.classList.remove('drag-over'));
      target.addEventListener('drop', e => {
        e.preventDefault();
        target.classList.remove('drag-over');
        const answer = e.dataTransfer.getData('text/plain');
        const chip   = $(`.dnd-chip[data-answer="${answer}"]`, containerEl);
        if (!chip) return;
        target.textContent    = chip.textContent;
        target.dataset.placed = answer;
        chip.classList.add('placed');
      });
    });

    // Touch
    chips.forEach(chip => {
      chip.addEventListener('touchstart', e => {
        e.preventDefault();
        const touch = e.touches[0];
        const ghost = chip.cloneNode(true);
        ghost.classList.add('touch-ghost');
        ghost.style.cssText = `position:fixed;z-index:9999;pointer-events:none;left:${touch.clientX - 40}px;top:${touch.clientY - 20}px;`;
        document.body.appendChild(ghost);
        chip._ghost  = ghost;
        chip._answer = chip.dataset.answer;
      }, { passive: false });

      chip.addEventListener('touchmove', e => {
        e.preventDefault();
        const touch = e.touches[0];
        if (chip._ghost) {
          chip._ghost.style.left = (touch.clientX - 40) + 'px';
          chip._ghost.style.top  = (touch.clientY - 20) + 'px';
        }
        zones.forEach(z => { const t = $('.dnd-zone-target', z); if (t) t.classList.remove('drag-over'); });
        const el = document.elementFromPoint(touch.clientX, touch.clientY);
        const zt = el && el.closest('.dnd-zone-target');
        if (zt) zt.classList.add('drag-over');
      }, { passive: false });

      chip.addEventListener('touchend', e => {
        if (chip._ghost) { chip._ghost.remove(); chip._ghost = null; }
        const touch = e.changedTouches[0];
        const el    = document.elementFromPoint(touch.clientX, touch.clientY);
        const zt    = el && el.closest('.dnd-zone-target');
        if (zt) {
          zt.textContent    = chip.textContent;
          zt.dataset.placed = chip._answer;
          chip.classList.add('placed');
        }
        zones.forEach(z => { const t = $('.dnd-zone-target', z); if (t) t.classList.remove('drag-over'); });
      });
    });
  }

  window.checkDnD = function (containerId) {
    const container = $('#' + containerId);
    if (!container) return;
    $$('.dnd-zone', container).forEach(zone => {
      const target  = $('.dnd-zone-target', zone);
      if (!target || !target.dataset.placed) return;
      if (target.dataset.placed === zone.dataset.correct) {
        target.classList.add('correct-placed');
      } else {
        target.classList.add('incorrect-placed');
      }
    });
  };

  window.resetDnD = function (containerId) {
    const container = $('#' + containerId);
    if (!container) return;
    $$('.dnd-zone-target', container).forEach(t => {
      t.textContent = 'Drop here';
      delete t.dataset.placed;
      t.classList.remove('correct-placed', 'incorrect-placed');
    });
    $$('.dnd-chip', container).forEach(c => c.classList.remove('placed', 'dragging'));
  };

  // Auto-init all dnd containers
  $$('.dnd-container').forEach(el => initDnD(el));

  /* ── GROUP CHAT ENGINE ─────────────────────────────────────── */
  function initChat(containerEl) {
    if (!containerEl) return;
    const messages    = $$('.chat-message', containerEl);
    const typingEl    = $('.chat-typing', containerEl);
    const typingAvEl  = $('#' + containerEl.id + '-typing-avatar') || $('.chat-avatar', typingEl);
    const progressEl  = $('.chat-progress', containerEl);
    let index = 0;

    // Build actor map from messages
    const actors = {};
    messages.forEach(msg => {
      const sender = msg.dataset.sender;
      const avatar = $('.chat-avatar', msg);
      if (avatar && !actors[sender]) {
        actors[sender] = { initial: avatar.textContent.trim(), style: avatar.style.background };
      }
    });

    function updateProgress() {
      if (progressEl) progressEl.textContent = index + ' / ' + messages.length + ' messages';
    }

    function showNext() {
      if (index >= messages.length) return;
      const msg    = messages[index];
      const sender = msg.dataset.sender;

      if (typingEl && actors[sender]) {
        if (typingAvEl) {
          typingAvEl.textContent       = actors[sender].initial;
          typingAvEl.style.background  = actors[sender].style;
        }
        typingEl.style.display = 'flex';
      }

      setTimeout(() => {
        if (typingEl) typingEl.style.display = 'none';
        msg.style.display = 'flex';
        msg.style.animation = 'fadeSlideUp 0.3s var(--ease-out)';
        index++;
        updateProgress();
      }, 800);
    }

    function showAll() {
      const iv = setInterval(() => {
        if (index >= messages.length) { clearInterval(iv); return; }
        showNext();
      }, 1200);
    }

    function reset() {
      index = 0;
      messages.forEach(m => { m.style.display = 'none'; m.style.animation = ''; });
      if (typingEl) typingEl.style.display = 'none';
      updateProgress();
    }

    // Bind controls
    const nextBtn  = $('.chat-next-btn',  containerEl);
    const allBtn   = $('.chat-all-btn',   containerEl);
    const resetBtn = $('.chat-reset-btn', containerEl);
    if (nextBtn)  nextBtn.addEventListener('click',  showNext);
    if (allBtn)   allBtn.addEventListener('click',   showAll);
    if (resetBtn) resetBtn.addEventListener('click', reset);

    updateProgress();
  }

  $$('.chat-window').forEach(el => initChat(el));

  /* ── FLOW ANIMATION ENGINE ─────────────────────────────────── */
  function initFlow(containerEl) {
    if (!containerEl) return;
    const stepsData  = JSON.parse(containerEl.dataset.steps || '[]');
    const labelEl    = $('.flow-step-label', containerEl);
    const progressEl = $('.flow-progress',   containerEl);
    const packet     = $('.flow-packet',     containerEl);
    let step = 0;

    function updateProgress() {
      if (progressEl) progressEl.textContent = 'Step ' + step + ' / ' + stepsData.length;
    }

    function animatePacket(fromId, toId) {
      if (!packet) return;
      const fromEl = $('#' + fromId);
      const toEl   = $('#' + toId);
      if (!fromEl || !toEl) return;
      const fromR = fromEl.getBoundingClientRect();
      const toR   = toEl.getBoundingClientRect();
      const contR = containerEl.getBoundingClientRect();
      const fx = fromR.left + fromR.width / 2  - contR.left;
      const fy = fromR.top  + fromR.height / 2 - contR.top;
      const tx = toR.left   + toR.width / 2    - contR.left;
      const ty = toR.top    + toR.height / 2   - contR.top;
      packet.style.setProperty('--packet-from-x', fx + 'px');
      packet.style.setProperty('--packet-from-y', fy + 'px');
      packet.style.setProperty('--packet-to-x',   tx + 'px');
      packet.style.setProperty('--packet-to-y',   ty + 'px');
      packet.style.display    = 'block';
      packet.style.animation  = 'none';
      packet.offsetHeight; // reflow
      packet.style.animation  = 'packetMove 0.8s var(--ease-in-out) forwards';
      setTimeout(() => { packet.style.display = 'none'; }, 850);
    }

    function next() {
      if (step >= stepsData.length) return;
      const s = stepsData[step];
      $$('.flow-actor', containerEl).forEach(a => a.classList.remove('active'));
      if (s.highlight) {
        const hEl = $('#' + s.highlight, containerEl) || $('#flow-' + s.highlight);
        if (hEl) hEl.classList.add('active');
      }
      if (s.packet && s.from && s.to) animatePacket('flow-' + s.from, 'flow-' + s.to);
      if (labelEl) labelEl.textContent = s.label || '';
      step++;
      updateProgress();
    }

    function reset() {
      step = 0;
      $$('.flow-actor', containerEl).forEach(a => a.classList.remove('active'));
      if (labelEl) labelEl.textContent = 'Click "Next Step" to begin';
      if (packet)  packet.style.display = 'none';
      updateProgress();
    }

    const nextBtn  = $('.flow-next-btn',  containerEl);
    const resetBtn = $('.flow-reset-btn', containerEl);
    if (nextBtn)  nextBtn.addEventListener('click',  next);
    if (resetBtn) resetBtn.addEventListener('click', reset);

    updateProgress();
  }

  $$('.flow-animation').forEach(el => initFlow(el));

  /* ── ARCHITECTURE DIAGRAM ──────────────────────────────────── */
  $$('.arch-component').forEach(comp => {
    comp.addEventListener('click', function () {
      const diagram = this.closest('.arch-diagram');
      $$('.arch-component', diagram).forEach(c => c.classList.remove('active'));
      this.classList.add('active');
      const descEl = $('.arch-description', diagram);
      if (descEl) descEl.textContent = this.dataset.desc || '';
    });
  });

  /* ── BUG CHALLENGE ─────────────────────────────────────────── */
  window.checkBugLine = function (el, isCorrect) {
    const challenge = el.closest('.bug-challenge');
    const feedback  = $('.bug-feedback', challenge);
    if (isCorrect) {
      el.classList.add('correct');
      feedback.innerHTML  = '<strong>Found it!</strong> ' + (el.dataset.explanation || '');
      feedback.className  = 'bug-feedback show success';
      $$('.bug-line', challenge).forEach(l => l.style.pointerEvents = 'none');
    } else {
      el.classList.add('incorrect');
      feedback.innerHTML  = (el.dataset.hint || 'Not this line — keep looking...');
      feedback.className  = 'bug-feedback show error';
      setTimeout(() => {
        el.classList.remove('incorrect');
        feedback.className = 'bug-feedback';
      }, 1800);
    }
  };

  /* ── LAYER TOGGLE ──────────────────────────────────────────── */
  window.showLayer = function (layerId, btn) {
    const demo = btn ? btn.closest('.layer-demo') : null;
    if (!demo) return;
    $$('.layer', demo).forEach(l => l.style.display = 'none');
    $$('.layer-tab', demo).forEach(t => t.classList.remove('active'));
    const layer = $('#' + layerId);
    if (layer) layer.style.display = 'block';
    btn.classList.add('active');
  };

})();

/* ═══════════════════════════════════════════════════════════════
   ASK AI — select text → ask about it
   Default (zero setup): jump to claude.ai / ChatGPT with the
   question pre-filled (uses the reader's own subscription).
   Optional: in-page chat via the reader's own Anthropic API key
   (stored in localStorage only — never written into this file).
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);

  const zh = (document.documentElement.lang || '').toLowerCase().startsWith('zh');
  const T = zh ? {
    askClaude: '问 Claude', askGpt: '问 ChatGPT', inPage: '页内提问', copy: '复制',
    copied: '已复制', panelTitle: '问 AI', settings: '⚙', close: '✕',
    placeholder: '继续追问…', send: '发送', thinking: '思考中…',
    setupTitle: 'API Key 设置', keyLabel: 'Anthropic API Key',
    keyNote: '页内对话需要你自己的 API key（在 console.anthropic.com 创建，按量付费）。key 只保存在你这台浏览器的本地存储里，不会写进课程文件——分享 HTML 不会泄露 key。不想配 key？用「问 Claude」按钮跳转网页版，走你的订阅，零配置。',
    modelLabel: '模型', save: '保存', saved: '已保存',
    modelNote: '默认 Opus（质量最好）；选 Haiku 更便宜更快。',
    errKey: 'API key 无效或未授权。检查设置，或改用「问 Claude」按钮。',
    errRate: '请求太频繁，稍等几秒再试。',
    errNet: '网络请求失败。检查网络，或改用「问 Claude」按钮跳转网页版。',
    errRefusal: 'AI 拒绝了这个请求。换个问法试试。',
    promptPrefix: (course, module) => '我在读课程《' + course + '》的「' + module + '」部分，下面这段没看懂，请用大白话解释：',
    sysPrompt: '你是一门互动课程的助教。用简体中文、大白话回答，解释概念时给生活化的例子。回答简洁，不超过 200 字，除非用户要求展开。'
  } : {
    askClaude: 'Ask Claude', askGpt: 'Ask ChatGPT', inPage: 'Chat here', copy: 'Copy',
    copied: 'Copied', panelTitle: 'Ask AI', settings: '⚙', close: '✕',
    placeholder: 'Ask a follow-up…', send: 'Send', thinking: 'Thinking…',
    setupTitle: 'API Key Settings', keyLabel: 'Anthropic API Key',
    keyNote: 'In-page chat needs your own API key (create one at console.anthropic.com, pay per use). The key is stored only in this browser’s local storage — never written into the course file, so sharing the HTML never leaks it. No key? Use the "Ask Claude" button instead — it opens claude.ai with your question pre-filled, using your subscription.',
    modelLabel: 'Model', save: 'Save', saved: 'Saved',
    modelNote: 'Default is Opus (best quality); pick Haiku for cheaper, faster answers.',
    errKey: 'API key invalid or unauthorized. Check settings, or use the "Ask Claude" button.',
    errRate: 'Too many requests — wait a few seconds and try again.',
    errNet: 'Network request failed. Check your connection, or use the "Ask Claude" button.',
    errRefusal: 'The AI declined this request. Try rephrasing.',
    promptPrefix: (course, module) => 'I’m reading the course “' + course + '”, section “' + module + '”. Please explain this passage in simple words:',
    sysPrompt: 'You are a teaching assistant for an interactive course. Answer in plain, simple English with everyday examples. Keep answers short (under 150 words) unless asked to go deeper.'
  };

  const LS_KEY = 'askai_key', LS_MODEL = 'askai_model';
  const MODELS = [
    ['claude-opus-5', 'Claude Opus 5'],
    ['claude-sonnet-5', 'Claude Sonnet 5'],
    ['claude-haiku-4-5', 'Claude Haiku 4.5']
  ];
  const courseTitle = (document.title || 'Course').trim();

  /* ── build DOM ────────────────────────────────────────────── */
  const bar = document.createElement('div');
  bar.className = 'askai-toolbar';
  bar.innerHTML =
    '<button class="askai-primary" data-act="claude">' + T.askClaude + '</button>' +
    '<button data-act="gpt">' + T.askGpt + '</button>' +
    '<button data-act="chat">' + T.inPage + '</button>' +
    '<button data-act="copy">' + T.copy + '</button>';
  document.body.appendChild(bar);

  const panel = document.createElement('div');
  panel.className = 'askai-panel';
  panel.innerHTML =
    '<div class="askai-head">' +
      '<span class="askai-title">' + T.panelTitle + '</span>' +
      '<button data-act="settings" title="Settings">' + T.settings + '</button>' +
      '<button data-act="close">' + T.close + '</button>' +
    '</div>' +
    '<div class="askai-quote" style="display:none"></div>' +
    '<div class="askai-messages"></div>' +
    '<div class="askai-settings" style="display:none">' +
      '<label>' + T.keyLabel + '</label>' +
      '<input type="password" class="askai-key" placeholder="sk-ant-...">' +
      '<p class="askai-note">' + T.keyNote + '</p>' +
      '<label>' + T.modelLabel + '</label>' +
      '<select class="askai-model">' +
        MODELS.map(m => '<option value="' + m[0] + '">' + m[1] + '</option>').join('') +
      '</select>' +
      '<p class="askai-note">' + T.modelNote + '</p>' +
      '<button class="askai-save">' + T.save + '</button>' +
    '</div>' +
    '<div class="askai-inputrow">' +
      '<textarea rows="1" placeholder="' + T.placeholder + '"></textarea>' +
      '<button class="askai-send">' + T.send + '</button>' +
    '</div>';
  document.body.appendChild(panel);

  const msgsEl = $('.askai-messages', panel);
  const quoteEl = $('.askai-quote', panel);
  const settingsEl = $('.askai-settings', panel);
  const inputRow = $('.askai-inputrow', panel);
  const inputEl = $('textarea', inputRow);
  const sendBtn = $('.askai-send', panel);

  let history = [];       // Anthropic messages format
  let pendingText = '';   // last selected text
  let pendingModule = '';

  /* ── selection toolbar ────────────────────────────────────── */
  function currentSelection() {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return null;
    const text = sel.toString().trim();
    if (text.length < 3 || text.length > 4000) return null;
    const node = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    if (!node || !node.closest('.module')) return null;
    return { sel, text, node };
  }

  document.addEventListener('mouseup', () => {
    setTimeout(() => {
      const cur = currentSelection();
      if (!cur) { bar.classList.remove('visible'); return; }
      pendingText = cur.text;
      const mod = cur.node.closest('.module');
      const titleEl = mod && mod.querySelector('.module-title');
      pendingModule = titleEl ? titleEl.textContent.trim() : '';
      const rect = cur.sel.getRangeAt(0).getBoundingClientRect();
      bar.classList.add('visible');
      const bw = bar.offsetWidth, bh = bar.offsetHeight;
      let left = rect.left + rect.width / 2 - bw / 2;
      left = Math.max(8, Math.min(left, window.innerWidth - bw - 8));
      let top = rect.top - bh - 10;
      if (top < 8) top = rect.bottom + 10;
      bar.style.left = left + 'px';
      bar.style.top = top + 'px';
    }, 10);
  });
  document.addEventListener('mousedown', (e) => {
    if (!bar.contains(e.target)) bar.classList.remove('visible');
  });

  function buildPrompt() {
    return T.promptPrefix(courseTitle, pendingModule || '—') + '\n\n“' + pendingText + '”';
  }

  bar.addEventListener('click', (e) => {
    const act = e.target.dataset && e.target.dataset.act;
    if (!act) return;
    const q = buildPrompt();
    if (act === 'claude') {
      window.open('https://claude.ai/new?q=' + encodeURIComponent(q), '_blank');
    } else if (act === 'gpt') {
      window.open('https://chatgpt.com/?q=' + encodeURIComponent(q), '_blank');
    } else if (act === 'copy') {
      (navigator.clipboard ? navigator.clipboard.writeText(q) : Promise.reject())
        .then(() => { e.target.textContent = T.copied; setTimeout(() => e.target.textContent = T.copy, 1200); })
        .catch(() => {
          const ta = document.createElement('textarea');
          ta.value = q; document.body.appendChild(ta); ta.select();
          document.execCommand('copy'); ta.remove();
          e.target.textContent = T.copied; setTimeout(() => e.target.textContent = T.copy, 1200);
        });
    } else if (act === 'chat') {
      openPanel(true);
    }
    if (act !== 'chat') bar.classList.remove('visible');
  });

  /* ── panel ────────────────────────────────────────────────── */
  function showSettings(show) {
    settingsEl.style.display = show ? 'block' : 'none';
    msgsEl.style.display = show ? 'none' : 'flex';
    inputRow.style.display = show ? 'none' : 'flex';
    quoteEl.style.display = (show || !pendingText) ? 'none' : 'block';
    if (show) {
      $('.askai-key', panel).value = localStorage.getItem(LS_KEY) || '';
      $('.askai-model', panel).value = localStorage.getItem(LS_MODEL) || MODELS[0][0];
    }
  }

  function openPanel(fromSelection) {
    panel.classList.add('open');
    bar.classList.remove('visible');
    if (!localStorage.getItem(LS_KEY)) { showSettings(true); return; }
    showSettings(false);
    if (fromSelection && pendingText) {
      history = [];
      msgsEl.innerHTML = '';
      quoteEl.textContent = pendingText;
      quoteEl.style.display = 'block';
      sendMessage(buildPrompt(), true);
    }
  }

  $('.askai-head', panel).addEventListener('click', (e) => {
    const act = e.target.dataset && e.target.dataset.act;
    if (act === 'close') panel.classList.remove('open');
    if (act === 'settings') showSettings(settingsEl.style.display === 'none');
  });

  $('.askai-save', panel).addEventListener('click', (e) => {
    localStorage.setItem(LS_KEY, $('.askai-key', panel).value.trim());
    localStorage.setItem(LS_MODEL, $('.askai-model', panel).value);
    e.target.textContent = T.saved;
    setTimeout(() => { e.target.textContent = T.save; showSettings(false); }, 700);
  });

  function addMsg(cls, text) {
    const el = document.createElement('div');
    el.className = 'askai-msg ' + cls;
    el.textContent = text;
    msgsEl.appendChild(el);
    msgsEl.scrollTop = msgsEl.scrollHeight;
    return el;
  }

  async function sendMessage(text, hideUserBubble) {
    if (!text) return;
    const key = localStorage.getItem(LS_KEY);
    if (!key) { showSettings(true); return; }
    if (!hideUserBubble) addMsg('user', text);
    history.push({ role: 'user', content: text });
    const thinkingEl = addMsg('thinking', T.thinking);
    sendBtn.disabled = true;
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-api-key': key,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: JSON.stringify({
          model: localStorage.getItem(LS_MODEL) || MODELS[0][0],
          max_tokens: 2000,
          system: T.sysPrompt + ' Course: ' + courseTitle + '. Section: ' + (pendingModule || '-') + '.',
          messages: history
        })
      });
      thinkingEl.remove();
      if (!res.ok) {
        history.pop();
        if (res.status === 401 || res.status === 403) addMsg('err', T.errKey);
        else if (res.status === 429) addMsg('err', T.errRate);
        else addMsg('err', T.errNet + ' (HTTP ' + res.status + ')');
        return;
      }
      const data = await res.json();
      if (data.stop_reason === 'refusal') { history.pop(); addMsg('err', T.errRefusal); return; }
      const answer = (data.content || [])
        .filter(b => b.type === 'text').map(b => b.text).join('\n').trim();
      if (!answer) { history.pop(); addMsg('err', T.errNet); return; }
      history.push({ role: 'assistant', content: answer });
      addMsg('ai', answer);
    } catch (err) {
      thinkingEl.remove();
      history.pop();
      addMsg('err', T.errNet);
    } finally {
      sendBtn.disabled = false;
    }
  }

  sendBtn.addEventListener('click', () => {
    const v = inputEl.value.trim();
    if (!v) return;
    inputEl.value = '';
    sendMessage(v, false);
  });
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendBtn.click(); }
  });
})();
