// 町中華 秀来軒 提案用サンプル
(function () {
  'use strict';

  // ----- スマホ用メニューの開閉 -----
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('global-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });
  }

  // ----- 固定ヘッダーの高さに合わせてスクロール位置を調整 -----
  var banner = document.querySelector('.sample-banner');
  var header = document.querySelector('.site-header');
  function adjustOffsets() {
    var bh = banner ? banner.offsetHeight : 0;
    if (header) header.style.top = bh + 'px';
    var hh = header ? header.offsetHeight : 0;
    document.documentElement.style.scrollPaddingTop = (bh + hh + 10) + 'px';
  }
  adjustOffsets();
  window.addEventListener('resize', adjustOffsets);

  // ----- 写真枠：images/ に写真があれば差し込み、無ければイラストのまま -----
  document.querySelectorAll('[data-photo]').forEach(function (slot) {
    var img = new Image();
    img.className = 'slot-photo';
    img.alt = slot.getAttribute('data-alt') || '';
    img.decoding = 'async';
    img.addEventListener('load', function () {
      slot.appendChild(img);
      slot.classList.add('has-photo');
      slot.removeAttribute('aria-hidden');
    });
    img.src = slot.getAttribute('data-photo');
  });

  // ----- 電話ボタン：サンプルなので発信せず案内を表示 -----
  // 公開時はこの処理を削除し、href を実際の番号にすればそのまま発信できます。
  var modal = document.getElementById('tel-modal');
  var lastFocus = null;
  function openModal() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    modal.querySelector('.modal-close').focus();
  }
  function closeModal() {
    modal.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll('.js-tel').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openModal();
    });
  });
  if (modal) {
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }
})();
