/* Vruddh Saathi - start-up */
(function (VS) {
  VS.SCHEMES = window.SCHEMES_DATA;
  window.addEventListener('hashchange', VS.render);
  VS.store.onChange(() => VS.softRender());
  VS.startReminders();
  if (!location.hash) location.hash = VS.store.me() ? '#/home' : '#/login';
  VS.render();
})(window.VS);
