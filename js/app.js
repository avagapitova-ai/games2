(function () {
  const state = {
    category: 'all',
    lastIdea: null
  };

  const els = {
    categoryBtns: document.querySelectorAll('.category-btn'),
    nicheInput: document.getElementById('nicheInput'),
    generateBtn: document.getElementById('generateBtn'),
    regenerateBtn: document.getElementById('regenerateBtn'),
    copyBtn: document.getElementById('copyBtn'),
    resultWrapper: document.getElementById('resultWrapper'),
    resultCard: document.getElementById('resultCard'),
    resultType: document.getElementById('resultType'),
    resultTag: document.getElementById('resultTag'),
    resultNiche: document.getElementById('resultNiche'),
    resultTitle: document.getElementById('resultTitle'),
    resultDescription: document.getElementById('resultDescription'),
    hookText: document.getElementById('hookText'),
    placeholder: document.getElementById('placeholder'),
    copyToast: document.getElementById('copyToast')
  };

  function getNiche() {
    return normalizeNiche(els.nicheInput.value);
  }

  function getPool(category) {
    if (category === 'all') {
      return Object.entries(CONTENT_IDEAS).flatMap(([type, ideas]) =>
        ideas.map((idea) => ({ ...idea, type }))
      );
    }
    return CONTENT_IDEAS[category].map((idea) => ({ ...idea, type: category }));
  }

  function pickRandom(pool, exclude) {
    const filtered = exclude
      ? pool.filter((item) => item.title !== exclude.sourceTitle || item.type !== exclude.type)
      : pool;

    const source = filtered.length ? filtered : pool;
    const base = source[Math.floor(Math.random() * source.length)];
    return personalizeIdea(base, getNiche());
  }

  function setLoading(isLoading) {
    els.generateBtn.classList.toggle('loading', isLoading);
    els.generateBtn.disabled = isLoading;
  }

  function showResult(idea) {
    state.lastIdea = idea;

    els.resultType.textContent = CATEGORY_LABELS[idea.type];
    els.resultTag.textContent = idea.tag;
    els.resultTitle.textContent = idea.title;
    els.resultDescription.textContent = idea.description;
    els.hookText.textContent = idea.hook;

    if (idea.niche) {
      els.resultNiche.textContent = `Ниша: ${idea.niche}`;
      els.resultNiche.hidden = false;
    } else {
      els.resultNiche.hidden = true;
    }

    els.placeholder.classList.add('hidden');
    els.resultWrapper.hidden = false;

    els.resultCard.classList.remove('reveal', 'shake');
    void els.resultCard.offsetWidth;
    els.resultCard.classList.add('reveal');
  }

  function generate() {
    setLoading(true);

    const delay = 400 + Math.random() * 300;

    setTimeout(() => {
      const pool = getPool(state.category);
      const idea = pickRandom(pool, state.lastIdea);
      showResult(idea);
      setLoading(false);
    }, delay);
  }

  function regenerate() {
    els.resultCard.classList.remove('reveal');
    els.resultCard.classList.add('shake');

    setTimeout(() => {
      const pool = getPool(state.category);
      const idea = pickRandom(pool, state.lastIdea);
      showResult(idea);
    }, 280);
  }

  async function copyIdea() {
    if (!state.lastIdea) return;

    const { type, tag, title, description, hook, niche } = state.lastIdea;
    const lines = [
      niche ? `Ниша: ${niche}` : null,
      `${CATEGORY_LABELS[type]} · ${tag}`,
      '',
      title,
      '',
      description,
      '',
      `Хук: ${hook}`
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      els.copyToast.hidden = false;
      setTimeout(() => {
        els.copyToast.hidden = true;
      }, 2200);
    } catch {
      els.copyToast.textContent = 'Не удалось скопировать — выделите текст вручную';
      els.copyToast.hidden = false;
      setTimeout(() => {
        els.copyToast.hidden = true;
        els.copyToast.textContent = 'Скопировано в буфер обмена!';
      }, 2500);
    }
  }

  els.categoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      els.categoryBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.category = btn.dataset.category;
    });
  });

  els.generateBtn.addEventListener('click', generate);
  els.regenerateBtn.addEventListener('click', regenerate);
  els.copyBtn.addEventListener('click', copyIdea);
})();
