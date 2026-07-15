'use strict';

// 桜の花びら
const petalCount = window.innerWidth < 700 ? 24 : 46;
for (let i = 0; i < petalCount; i += 1) {
  const petal = document.createElement('i');
  petal.className = 'petal';
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.opacity = (0.35 + Math.random() * 0.6).toFixed(2);
  petal.style.animationDuration = `${7 + Math.random() * 8}s`;
  petal.style.animationDelay = `${-Math.random() * 14}s`;
  petal.style.transform = `scale(${0.55 + Math.random() * 0.9})`;
  document.body.appendChild(petal);
}

// LINEスタンプの言語タブ
for (const button of document.querySelectorAll('.sticker-tab')) {
  button.addEventListener('click', () => {
    for (const tab of document.querySelectorAll('.sticker-tab')) {
      tab.classList.remove('active');
      tab.setAttribute('aria-selected', 'false');
    }
    for (const panel of document.querySelectorAll('.sticker-panel')) {
      panel.classList.remove('active');
    }
    button.classList.add('active');
    button.setAttribute('aria-selected', 'true');
    const panel = document.getElementById(button.dataset.target);
    if (panel) panel.classList.add('active');
  });
}

// NEWSは data/news.json の先頭3件を表示
async function loadNews() {
  const root = document.querySelector('[data-news-list]');
  if (!root) return;
  try {
    const response = await fetch('./data/news.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const items = await response.json();
    root.innerHTML = '';
    for (const item of items.slice(0, 3)) {
      const row = document.createElement('div');
      row.className = 'news-item-live';

      const date = document.createElement('span');
      date.className = 'news-date-live';
      date.textContent = item.date || '';

      const title = document.createElement('span');
      title.className = 'news-title-live';
      title.textContent = item.title || '';

      row.append(date, title);
      root.appendChild(row);
    }
  } catch (error) {
    // ローカルで index.html を直接開いた場合は、HTML内の初期表示を維持します。
    console.warn('NEWSの読み込みをスキップしました:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadNews);
