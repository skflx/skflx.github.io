/* =============================================================
   Quiz feedback — window.QuizFeedback
   Pure DOM (createElement / textContent only — never innerHTML).
   Reads window.QUIZ_FEEDBACK = { live: boolean, endpoint: string }.
   Returns null from itemBar / sectionBar when unconfigured or not live.
   ============================================================= */
(function () {
  'use strict';

  const WHO_KEY = 'quiz:fb_who';
  const KINDS = [
    { id: 'error', label: 'Factual error' },
    { id: 'wording', label: 'Unclear wording' },
    { id: 'outdated', label: 'Outdated' },
    { id: 'suggestion', label: 'Suggestion' },
  ];

  function getCfg() {
    const cfg = window.QUIZ_FEEDBACK;
    if (!cfg || cfg.live !== true || typeof cfg.endpoint !== 'string' || !cfg.endpoint) return null;
    return cfg;
  }

  function loadWho() {
    try { return localStorage.getItem(WHO_KEY) || ''; } catch (e) { return ''; }
  }
  function saveWho(v) {
    try {
      if (v) localStorage.setItem(WHO_KEY, v);
      else localStorage.removeItem(WHO_KEY);
    } catch (e) { /* no-op */ }
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildBar(meta) {
    if (!getCfg()) return null;

    const wrap = el('div', 'ok-fb');
    const toggle = el('button', 'ok-fb-toggle', 'Spot an error? Suggest a fix');
    toggle.type = 'button';
    toggle.setAttribute('data-fb-toggle', '');
    toggle.setAttribute('aria-expanded', 'false');

    const panel = el('div', 'ok-fb-panel');
    panel.hidden = true;

    let selectedKind = 'error';
    const kindsGroup = el('div', 'ok-fb-kinds');
    kindsGroup.setAttribute('role', 'radiogroup');
    kindsGroup.setAttribute('aria-label', 'Feedback type');

    const kindBtns = KINDS.map((k) => {
      const b = el('button', 'ok-fb-kind', k.label);
      b.type = 'button';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', k.id === selectedKind ? 'true' : 'false');
      b.dataset.kind = k.id;
      b.addEventListener('click', () => selectKind(k.id));
      b.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const idx = (KINDS.findIndex((x) => x.id === k.id) + 1) % KINDS.length;
          selectKind(KINDS[idx].id);
          kindBtns[idx].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const idx = (KINDS.findIndex((x) => x.id === k.id) - 1 + KINDS.length) % KINDS.length;
          selectKind(KINDS[idx].id);
          kindBtns[idx].focus();
        }
      });
      kindsGroup.appendChild(b);
      return b;
    });

    function selectKind(id) {
      selectedKind = id;
      kindBtns.forEach((b) => {
        b.setAttribute('aria-checked', b.dataset.kind === id ? 'true' : 'false');
      });
    }

    const msg = el('textarea', 'ok-fb-msg');
    msg.rows = 2;
    msg.maxLength = 2000;
    msg.placeholder = 'What should change? (cite a source if factual)\u2026';

    const row = el('div', 'ok-fb-row');
    const src = el('input', 'ok-fb-src');
    src.type = 'text';
    src.placeholder = 'Source (optional)';

    const who = el('input', 'ok-fb-who');
    who.type = 'text';
    who.placeholder = 'Name / PGY (optional)';
    who.value = loadWho();
    who.addEventListener('input', () => saveWho(who.value.trim()));
    row.appendChild(src);
    row.appendChild(who);

    const hp = el('input', 'ok-fb-hp');
    hp.type = 'text';
    hp.tabIndex = -1;
    hp.autocomplete = 'off';
    hp.setAttribute('aria-hidden', 'true');

    const err = el('p', 'ok-fb-err');
    err.setAttribute('role', 'alert');
    err.hidden = true;

    const actions = el('div', 'ok-fb-actions');
    const sendBtn = el('button', 'ok-btn ok-btn--primary ok-btn--sm', 'Send');
    sendBtn.type = 'button';
    const cancelBtn = el('button', 'ok-btn ok-btn--sm', 'Cancel');
    cancelBtn.type = 'button';
    actions.appendChild(sendBtn);
    actions.appendChild(cancelBtn);

    panel.appendChild(kindsGroup);
    panel.appendChild(msg);
    panel.appendChild(row);
    panel.appendChild(hp);
    panel.appendChild(err);
    panel.appendChild(actions);

    function open() {
      panel.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      msg.focus();
    }
    function close() {
      panel.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', () => {
      if (panel.hidden) open();
      else close();
    });

    cancelBtn.addEventListener('click', () => {
      close();
      toggle.focus();
    });

    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        close();
        toggle.focus();
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault();
        submit();
      }
    });

    function submit() {
      const cfg = getCfg();
      if (!cfg) return;
      const message = msg.value.trim();
      if (!message) {
        err.textContent = 'Please describe what should change.';
        err.hidden = false;
        msg.focus();
        return;
      }
      const whoVal = who.value.trim();
      saveWho(whoVal);

      sendBtn.disabled = true;
      err.hidden = true;
      err.textContent = '';

      const payload = {
        // The deployed Worker still knows the Quiz pages by their old names (docs/wip.md).
        surface: (meta.surface || '').replace(/^quiz-/, 'oksat-'),
        slug: meta.slug || '',
        target: meta.target || '',
        title: meta.title || '',
        url: meta.url || location.href,
        subspecialty: meta.subspecialty || '',
        section: meta.section || '',
        concepts: meta.concepts || '',
        stem: meta.stem || '',
        file: meta.file || '',
        notes: meta.notes || [],
        kind: selectedKind,
        message: message,
        source: src.value.trim(),
        who: whoVal,
        hp: hp.value,
      };

      fetch(cfg.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
        .then((res) => res.json().catch(() => null).then((data) => ({ ok: res.ok, status: res.status, data })))
        .then(({ ok, status, data }) => {
          if (!ok || !data || data.ok !== true) {
            throw new Error((data && data.error) || ('Request failed (' + status + ')'));
          }
          const num = Number(data.number);
          const sentText = num > 0
            ? 'Sent \u00b7 Issue #' + num + ' opened \u2014 thank you.'
            : 'Sent \u00b7 Issue opened \u2014 thank you.';
          const sent = el('p', 'ok-fb-sent', sentText);
          sent.setAttribute('role', 'status');
          wrap.replaceChildren(sent);
        })
        .catch((e) => {
          sendBtn.disabled = false;
          err.textContent = (e && e.message) || 'Could not send feedback. Please try again.';
          err.hidden = false;
        });
    }

    sendBtn.addEventListener('click', submit);

    wrap.appendChild(toggle);
    wrap.appendChild(panel);
    return wrap;
  }

  /* Inline markup to plain text: [[tag|…|text]] keeps its last part; *, ** and [TAG] cites drop. */
  function plainText(s) {
    return String(s == null ? '' : s)
      .replace(/\[\[([^\]]*)\]\]/g, (m, inner) => inner.slice(inner.lastIndexOf('|') + 1))
      .replace(/\*\*?/g, '')
      .replace(/\s*\[[A-Z][^\]]*\]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function pageUrl(path) {
    try { return new URL(path, location.href).href; } catch (e) { return ''; }
  }

  function itemBar(opts) {
    if (!opts) return null;
    const item = opts.item || {};
    const slug = opts.slug || '';
    const id = opts.itemId || '';
    const stem = plainText(item.stem);
    return buildBar({
      surface: opts.surface || 'quiz-study',
      slug: slug,
      subspecialty: opts.subspecialty || '',
      target: id,
      title: opts.title || '',
      section: item.section || '',
      concepts: Array.isArray(item.concepts) ? item.concepts.join(', ') : '',
      stem: stem.length > 160 ? stem.slice(0, 159) + '\u2026' : stem,
      file: slug ? 'js/quiz/modules/' + slug + '.js' : '',
      notes: Array.isArray(opts.notes) ? opts.notes : [],
      url: slug && id ? pageUrl('quiz-study.html?m=' + encodeURIComponent(slug) + '&q=' + encodeURIComponent(id)) : '',
    });
  }

  function sectionBar(opts) {
    if (!opts) return null;
    const target = opts.chapterId && opts.sectionId
      ? opts.chapterId + '/' + opts.sectionId
      : (opts.sectionId || opts.chapterId || '');
    const slug = opts.slug || '';
    return buildBar({
      surface: 'quiz-learn',
      slug: slug,
      subspecialty: opts.subspecialty || '',
      target: target,
      title: opts.title || '',
      section: opts.section || '',
      file: slug && opts.chapterId ? 'js/quiz/guides/' + slug + '/' + opts.chapterId + '.js' : '',
      notes: Array.isArray(opts.notes) ? opts.notes : [],
      url: slug && opts.chapterId
        ? pageUrl('quiz-learn.html?g=' + encodeURIComponent(slug) + '&c=' + encodeURIComponent(opts.chapterId)
          + (opts.sectionId ? '#' + encodeURIComponent(opts.sectionId) : ''))
        : '',
    });
  }

  function toggleActive(rootEl) {
    if (!getCfg()) return false;
    const scope = rootEl || document;
    const toggles = scope.querySelectorAll('[data-fb-toggle]');
    for (let i = 0; i < toggles.length; i++) {
      const btn = toggles[i];
      if (btn.offsetParent !== null || toggles.length === 1) {
        btn.click();
        return true;
      }
    }
    return false;
  }

  window.QuizFeedback = {
    itemBar: itemBar,
    sectionBar: sectionBar,
    toggleActive: toggleActive,
  };
})();
