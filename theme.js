/* theme.js — 밝은 화면 / 어두운 화면 전환
   - 선택값은 localStorage('lgu2mode.theme')에 저장해 새로고침·재방문에도 유지한다.
   - 첫 화면이 그려지기 전 적용은 index.html <head>의 짧은 스크립트가 맡는다(깜빡임 방지).
   - 색은 styles.css의 변수만 바꾸므로 지도(SVG)·표·입력창까지 함께 바뀐다. */
(function () {
  'use strict';

  var KEY = 'lgu2mode.theme';
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem(KEY) === 'dark' ? 'dark' : 'light'; } catch (e) { return 'light'; }
  }

  function apply(theme) {
    var dark = theme === 'dark';
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    var btn = document.getElementById('themeToggle');
    if (!btn) return;
    btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    btn.setAttribute('aria-label', dark ? '밝은 화면으로 전환' : '어두운 화면으로 전환');
    btn.title = dark ? '밝은 화면으로 전환' : '어두운 화면으로 전환';
    var ico = btn.querySelector('.tt-ico');
    var label = btn.querySelector('.tt-label');
    if (ico) ico.textContent = dark ? '☀️' : '🌙';
    if (label) label.textContent = dark ? '밝은 화면' : '어두운 화면';
  }

  function toggle() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(KEY, next); } catch (e) { /* 저장이 막혀도 이번 화면에는 적용한다 */ }
    apply(next);
  }

  function init() {
    apply(saved());
    var btn = document.getElementById('themeToggle');
    if (btn) btn.addEventListener('click', toggle);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
