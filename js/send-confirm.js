// Shows a pop-up message when someone submits the request form, before it is sent.
// The artist writes the message in Pages CMS (Site text > Home page > "Pop-up before
// sending"). While the message is empty, the form sends straight away as before.
// The visitor must tick "I have read and understand" before Send works; the request
// email then shows terms_agreed (yes + time) and terms_shown (the message they saw).
(function () {
  const form = document.querySelector('form[name="commission"]');
  const dlg = document.getElementById('send-confirm');
  if (!form || !dlg || typeof dlg.showModal !== 'function') return;

  let popup = null;   // { title, text, send, back } once loaded
  let confirmed = false;
  const clean = v => (typeof v === 'string' ? v.trim() : '');

  fetch('content/site.json')
    .then(r => r.json())
    .then(site => {
      const h = site.home || {};
      if (!clean(h.confirmText)) return;
      popup = {
        title: clean(h.confirmTitle),
        text: clean(h.confirmText),
        send: clean(h.confirmSend) || 'Send request',
        back: clean(h.confirmBack) || 'Go back',
        agree: clean(h.confirmAgree) || 'I have read and understand this'
      };
      document.getElementById('confirm-title').textContent = popup.title;
      document.getElementById('confirm-title').hidden = !popup.title;
      document.getElementById('confirm-text').textContent = popup.text;
      document.getElementById('confirm-send').textContent = popup.send;
      document.getElementById('confirm-back').textContent = popup.back;
      document.getElementById('confirm-agree-label').textContent = popup.agree;
    })
    .catch(() => {});

  // The browser has already checked the required fields when this runs.
  form.addEventListener('submit', e => {
    if (!popup || confirmed) return;
    e.preventDefault();
    agree.checked = false;
    sendBtn.disabled = true;
    dlg.showModal();
  });
  const agree = document.getElementById('confirm-agree');
  const sendBtn = document.getElementById('confirm-send');
  agree.addEventListener('change', () => { sendBtn.disabled = !agree.checked; });
  sendBtn.addEventListener('click', () => {
    if (!agree.checked) return;
    form.elements.terms_agreed.value = 'Yes, ' + new Date().toLocaleString();
    form.elements.terms_shown.value = popup.text;
    confirmed = true;
    dlg.close();
    form.requestSubmit ? form.requestSubmit() : form.submit();
  });
  document.getElementById('confirm-back').addEventListener('click', () => dlg.close());
})();
