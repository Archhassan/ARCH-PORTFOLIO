// Shows the newest works published by Gallery Publisher (repo: my-gallery) on the home page.
(function () {
  const GALLERY = 'https://archhassan.github.io/my-gallery/';
  const LIMIT = 4;
  const TYPES = { video: 'فيديو', panorama: 'بانوراما 360', pdf: 'ملف PDF', other: 'رابط' };
  const section = document.getElementById('latest-works');
  const grid = document.getElementById('latest-works-grid');
  if (!section || !grid) return;

  fetch(GALLERY + 'gallery.json?v=' + Date.now())
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(data => {
      const items = (Array.isArray(data.items) ? data.items : []).slice().sort((a, b) => b.id - a.id).slice(0, LIMIT);
      items.forEach(item => {
        const target = new URL(item.href, GALLERY);
        if (!/^https?:$/.test(target.protocol)) return;
        const title = (item.shareTitle || '').trim() || 'من أعمال المكتب';
        const card = document.createElement('a');
        card.className = 'project-card';
        card.href = target.href;
        card.target = '_blank';
        card.rel = 'noopener';
        const img = document.createElement('img');
        img.src = GALLERY + 'images/' + encodeURIComponent(item.imageFileName);
        img.alt = title;
        img.loading = 'lazy';
        const body = document.createElement('div');
        body.className = 'card-copy';
        const label = document.createElement('p');
        label.textContent = TYPES[item.type] || TYPES.other;
        const heading = document.createElement('h3');
        heading.textContent = title;
        heading.style.fontSize = '22px';
        const number = document.createElement('span');
        number.textContent = String(grid.children.length + 1).padStart(2, '0');
        body.append(label, heading, number);
        card.append(img, body);
        grid.append(card);
      });
      if (grid.children.length) section.hidden = false;
    })
    .catch(() => { /* gallery unavailable: the section stays hidden */ });
})();
