/* Stare adresy Kapi* prowadzą do nowych Cappy*, razem z podstroną, parametrami i kodem po #. */
(function () {
  var m = /^\/([^\/]+)(\/.*)?$/.exec(location.pathname); if (!m) return;
  var stare = m[1], nowe = stare === 'Kapixel' ? 'CappyPixel' : /^Kapi[A-Z]/.test(stare) ? 'Cappy' + stare.slice(4) : null; if (!nowe) return;
  var reszta = (m[2] || '/').replace(/\/Kapi(?=[A-Z][^\/]*\.html$)/, '/Cappy');
  location.replace('/' + nowe + reszta + location.search + location.hash);
})();
