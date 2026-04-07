/* ════════════════════════════════════════
   instagram.js  —  Builds the Instagram-style feed
════════════════════════════════════════ */

function buildInstagram() {

  /* ── Stories ── */
  const storiesWrap = document.getElementById('instaStories');
  PHOTOS.slice(0, 8).forEach((p, i) => {
    const item  = document.createElement('div');
    item.className = 'story-item';

    const ring  = document.createElement('div');
    ring.className = 'story-ring';

    const img   = document.createElement('img');
    img.src     = p.url;
    img.loading = 'lazy';
    img.alt     = 'story';

    ring.appendChild(img);

    const lbl   = document.createElement('div');
    lbl.className   = 'story-label';
    lbl.textContent = 'Story ' + (i + 1);

    item.append(ring, lbl);
    storiesWrap.appendChild(item);
  });

  /* ── Profile header text ── */
  document.querySelector('.insta-name').textContent = INSTA_USERNAME + ' 🌹';
  document.querySelector('.insta-bio').textContent  = INSTA_BIO;

  /* ── Feed posts ── */
  const feed = document.getElementById('instaFeed');
  PHOTOS.forEach(p => {
    const likes = (Math.floor(Math.random() * 900) + 100).toLocaleString();
    const mins  = Math.floor(Math.random() * 59) + 1;

    const post = document.createElement('div');
    post.className = 'insta-post';
    post.innerHTML = `
      <div class="post-header">
   
        <img class="post-avatar" src="${p.url}" loading="lazy" alt="avatar"/>

        <div>
          <div class="post-user">${INSTA_USERNAME}</div>
          <div class="post-location">My Heart 💖</div>
        </div>
        <span class="post-more">···</span>
      </div>
      <img class="post-img" src="${p.url.replace('/800/800', '/600/600')}" loading="lazy" alt="${p.caption}"/>
      <div class="post-actions">
        <span title="Like">❤️</span>
        <span title="Comment">💬</span>
        <span title="Share">📤</span>
      </div>
      <div class="post-likes">${likes} likes</div>
      <div class="post-caption"><b>${INSTA_USERNAME}</b> ${p.caption}</div>
      <div class="post-time">${mins} minutes ago</div>
    `;
    feed.appendChild(post);
  });
}
