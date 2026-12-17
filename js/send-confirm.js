// Pop-up shown when someone submits the request form, before it is sent.
// It shows the price list (Site text > Pricing page > Price list) and the artist's
// terms (Site text > Home page > "Pop-up before sending: message"). The visitor must
// tick "I have read and agree" before Send works. The request email then records:
//   terms_agreed  "Yes" + the date and time they ticked it
//   prices_shown  the exact prices they saw
//   terms_shown   the exact terms they saw
// If there are no prices and no terms, the form sends straight away.
(function () {
  const form = document.querySelector('form[name="commission"]');
  const dlg = document.getElementById('send-confirm');
  if (!form || !dlg || typeof dlg.showModal !== 'function') return;
  const $ = id => document.getElementById(id);
  const clean = v => (typeof v === 'string' ? v.trim() : '');

  let popup = null;
  let confirmed = false;

  fetch('content/site.json')
    .then(r => r.json())
    .then(site => {
      const h = site.home || {};
      const p = site.pricing || {};
      const prices = (Array.isArray(p.prices) ? p.prices : []).map(clean).filter(Boolean);
      const text = clean(h.confirmText);
      if (!prices.length && !text) return;
      popup = { text, prices, pricesText: clean(p.pricingText) };
      $('confirm-title').textContent = clean(h.confirmTitle);
      $('confirm-title').hidden = !clean(h.confirmTitle);
      $('confirm-text').textContent = text;
      $('confirm-text').hidden = !text;
      if (prices.length) {
        $('confirm-prices').hidden = false;
        $('confirm-prices-title').textContent = clean(h.confirmPricesTitle) || 'Prices';
        $('confirm-prices-text').textContent = popup.pricesText;
        $('confirm-prices-text').hidden = !popup.pricesText;
        $('confirm-prices-list').replaceChildren(...prices.map(s => {
          const li = document.createElement('li');
          li.textContent = s;
          return li;
        }));
      }
      $('confirm-send').textContent = clean(h.confirmSend) || 'Send request';
      $('confirm-back').textContent = clean(h.confirmBack) || 'Go back';
      $('confirm-agree-label').textContent = clean(h.confirmAgree) || 'I have read and agree to the prices and terms above';
    })
    .catch(() => {});

  const agree = $('confirm-agree');
  const sendBtn = $('confirm-send');

  // The browser has already checked the required fields when this runs.
  form.addEventListener('submit', e => {
    if (!popup || confirmed) return;
    e.preventDefault();
    agree.checked = false;
    sendBtn.disabled = true;
    dlg.showModal();
    dlg.scrollTop = 0;
  });
  agree.addEventListener('change', () => { sendBtn.disabled = !agree.checked; });
  sendBtn.addEventListener('click', () => {
    if (!agree.checked) return;
    form.elements.terms_agreed.value = 'Yes, ' + new Date().toLocaleString();
    form.elements.prices_shown.value = [popup.pricesText, ...popup.prices.map(s => '- ' + s)].filter(Boolean).join('\n');
    form.elements.terms_shown.value = popup.text;
    confirmed = true;
    dlg.close();
    form.requestSubmit ? form.requestSubmit() : form.submit();
  });
  $('confirm-back').addEventListener('click', () => dlg.close());
})();
