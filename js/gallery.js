// Loads artworks from content/gallery.json and shows them on the home page.
// The artist adds new pieces through the admin (step 2), which edits that file.
//
// Optional photo credit, for drawings based on someone else's photo:
//   "credit":     photographer's name, e.g. "Jane Doe"
//   "creditUrl":  link to the photographer or the original photo
//   "creditNote": optional extra, e.g. "Used with permission" or "CC BY 4.0"

const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function creditHtml(a) {
  if (!a.credit) return '';
  const name = a.creditUrl && /^https?:\/\//.test(a.creditUrl)
    ? `<a href="${esc(a.creditUrl)}" target="_blank" rel="noopener">${esc(a.credit)}</a>`
    : esc(a.credit);
  const note = a.creditNote ? ` (${esc(a.creditNote)})` : '';
  return `<span class="credit">Based on a photo by ${name}${note}</span>`;
}

fetch('content/gallery.json')
  .then(r => r.json())
  .then(data => {
    const grid = document.getElementById('gallery');
    const items = data.artworks || [];
    if (!items.length) {
      grid.innerHTML = '<p class="empty">New work coming soon.</p>';
      return;
    }
    grid.innerHTML = items.map(a => `
      <figure>
        <img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">
        <figcaption>${esc(a.title)}${a.year ? ', ' + esc(a.year) : ''}${creditHtml(a)}</figcaption>
      </figure>`).join('');
  })
  .catch(() => {
    document.getElementById('gallery').innerHTML =
      '<p class="empty">Could not load the gallery. Preview the site with a local server (see README).</p>';
  });
