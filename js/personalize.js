function normalizeNiche(niche) {
  return niche.trim().replace(/\s+/g, ' ');
}

function containsNiche(text, niche) {
  return text.toLowerCase().includes(niche.toLowerCase());
}

function personalizeText(text, niche) {
  const replacements = [
    [/\{ниша\}/gi, `«${niche}»`],
    [/в вашей нише/gi, `в нише «${niche}»`],
    [/вашей нише/gi, `нише «${niche}»`],
    [/из вашей ниши/gi, `из ниши «${niche}»`],
    [/свою нишу/gi, `нишу «${niche}»`],
    [/вашей тематике/gi, `нише «${niche}»`],
    [/вашей профессии/gi, `сфере «${niche}»`],
    [/по вашей теме/gi, `по теме «${niche}»`],
    [/в индустрии/gi, `в нише «${niche}»`],
    [/индустрии/gi, `нише «${niche}»`],
    [/\[ваша роль\]/g, `специалиста в «${niche}»`],
    [/вашему бизнесу/gi, `проекту в нише «${niche}»`],
    [/вашей аудитории/gi, `аудитории в нише «${niche}»`]
  ];

  return replacements.reduce((result, [pattern, value]) => result.replace(pattern, value), text);
}

function weaveNicheIntoTitle(title, niche) {
  if (containsNiche(title, niche)) return title;

  if (/^«.+»$/.test(title)) {
    return title.replace(/^«(.+)»$/, `«$1» для «${niche}»`);
  }

  if (title.includes(' для ')) {
    return `${title} в нише «${niche}»`;
  }

  return `${title} для «${niche}»`;
}

function weaveNicheIntoDescription(description, niche, type) {
  if (containsNiche(description, niche)) return description;

  const tips = {
    post: `Сфокусируйтесь на болях и интересах аудитории в нише «${niche}».`,
    reels: `Покажите пример из практики «${niche}» — зритель должен узнать себя.`,
    stories: `Используйте стикеры и интерактив, актуальный для подписчиков в «${niche}».`,
    rubric: `Рубрика станет узнаваемым форматом для вашей аудитории в «${niche}».`
  };

  return `${description} ${tips[type] || tips.post}`;
}

function weaveNicheIntoHook(hook, niche) {
  if (containsNiche(hook, niche)) return hook;

  const inner = hook.replace(/^«\s*|\s*»$/g, '');
  const variants = [
    `«${inner} — особенно для «${niche}»»`,
    `«Если вы в «${niche}», начните с этого: ${inner.charAt(0).toLowerCase()}${inner.slice(1)}»`,
    `«В «${niche}» это срабатывает лучше всего: ${inner.charAt(0).toLowerCase()}${inner.slice(1)}»`
  ];

  return variants[Math.floor(Math.random() * variants.length)];
}

function personalizeIdea(idea, rawNiche) {
  const niche = normalizeNiche(rawNiche);

  if (!niche) {
    return { ...idea, niche: '', sourceTitle: idea.title };
  }

  return {
    ...idea,
    niche,
    sourceTitle: idea.title,
    title: weaveNicheIntoTitle(personalizeText(idea.title, niche), niche),
    description: weaveNicheIntoDescription(personalizeText(idea.description, niche), niche, idea.type),
    hook: weaveNicheIntoHook(personalizeText(idea.hook, niche), niche)
  };
}
