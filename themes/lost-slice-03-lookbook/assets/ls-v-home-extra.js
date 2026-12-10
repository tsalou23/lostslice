/* Lost Slice · v3 Lookbook home, after the shared home script: keep the sample email linked but not printed. */
(() => {
  const vi = document.getElementById('visit-info');
  new MutationObserver(() => vi.querySelectorAll('a[href^="mailto:"]').forEach(a => { if (a.textContent.includes('@')) a.textContent = F.t('foot.mail'); })).observe(vi, { childList: true });
})();
