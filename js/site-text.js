// Fills page text from content/site.json, which the artist edits in Pages CMS
// (the "Site text" section). The HTML keeps the same text as a fallback.
//   data-text="home.heroTitle"  -> replaces the element's text
//   data-list="pricing.prices"  -> rebuilds a <ul>/<ol> from a list of lines
//   data-img / data-bg          -> swaps an <img> src / a background image
//   data-logo                   -> studio name, one word per line
//   data-items="howItWorks.tips" -> rebuilds a list of cards from the <template> inside;
//                                  [data-field] elements get each item's values
(function () {
  const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
  fetch('content/site.json')
    .then(r => r.json())
    .then(site => {
      document.querySelectorAll('[data-text]').forEach(el => {
        const v = get(site, el.dataset.text);
        if (typeof v === 'string' && v.trim()) el.textContent = v;
      });
      document.querySelectorAll('[data-list]').forEach(el => {
        const v = get(site, el.dataset.list);
        if (!Array.isArray(v)) return;
        const items = v.filter(s => typeof s === 'string' && s.trim());
        if (!items.length) return;
        el.replaceChildren(...items.map(s => {
          const li = document.createElement('li');
          li.textContent = s;
          return li;
        }));
      });
      const isImg = v => typeof v === 'string' && /^(\/|https:\/\/)[^"'()\s]+$/.test(v.trim());
      document.querySelectorAll('[data-img]').forEach(el => {
        const v = get(site, el.dataset.img);
        if (isImg(v)) el.src = v.trim();
      });
      document.querySelectorAll('[data-bg]').forEach(el => {
        const v = get(site, el.dataset.bg);
        if (isImg(v)) el.style.backgroundImage = `url("${v.trim()}")`;
      });
      document.querySelectorAll('[data-items]').forEach(el => {
        const v = get(site, el.dataset.items);
        const tpl = el.querySelector('template');
        if (!tpl || !Array.isArray(v)) return;
        const items = v.filter(o => o && typeof o === 'object' && Object.values(o).some(x => typeof x === 'string' && x.trim()));
        if (!items.length) return;
        const nodes = items.map(o => {
          const node = tpl.content.firstElementChild.cloneNode(true);
          node.querySelectorAll('[data-field]').forEach(f => {
            const val = typeof o[f.dataset.field] === 'string' ? o[f.dataset.field].trim() : '';
            if (f.tagName === 'IMG') {
              if (isImg(val)) { f.src = val; f.alt = o.title || o.topic || ''; }
              else if (f.dataset.placeholder) f.src = f.dataset.placeholder;
              else f.remove();
            } else if (val) f.textContent = val;
            else f.remove();
          });
          return node;
        });
        el.replaceChildren(tpl, ...nodes);
      });
      const name = get(site, 'studio.name');
      if (typeof name === 'string' && name.trim()) {
        document.querySelectorAll('[data-logo]').forEach(el => {
          const words = name.trim().split(/\s+/);
          el.replaceChildren();
          words.forEach((w, i) => {
            if (i) el.appendChild(document.createElement('br'));
            el.appendChild(document.createTextNode(w));
          });
        });
        document.querySelectorAll('[data-studio]').forEach(el => { el.textContent = name.trim(); });
      }
    })
    .catch(() => {}); // keep the built-in text if the file can't be loaded
})();
