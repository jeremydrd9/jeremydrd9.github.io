/* PostHog sur le site (même projet que l'app, propriété source = 'website').
   Volontairement léger : pas de capture automatique, pas d'enregistrement de session, pas de cookie
   (persistance en mémoire, donc pas de bandeau de consentement). Trois événements :
   $pageview, store_click (clic vers l'App Store ou Google Play), tool_used (envoyé par les outils). */
(function () {
  var live = /(^|\.)acne-track\.com$/.test(location.hostname);
  var test = false;
  try { test = localStorage.getItem('ph_test') === '1'; } catch (e) {}
  if (!live && !test) return;
  var s = document.createElement('script');
  s.src = 'https://us-assets.i.posthog.com/static/array.js';
  s.async = true;
  s.onload = function () {
    var ph = window.posthog;
    if (!ph || !ph.init) return;
    ph.init('phc_PYycCayzr4j9yP8vm5EhgRCbyg7Vv3JbwbAjsCD4sJd', {
      api_host: 'https://us.i.posthog.com',
      autocapture: false,
      capture_pageview: true,
      capture_pageleave: false,
      disable_session_recording: true,
      disable_surveys: true,
      capture_performance: false,
      capture_dead_clicks: false,
      capture_heatmaps: false,
      capture_exceptions: false,
      advanced_disable_feature_flags: true,
      persistence: 'memory',
      person_profiles: 'identified_only',
      /* Les outils gardent la liste collée après le # de l'adresse (lien partageable) : elle ne doit jamais partir. */
      before_send: function (ev) {
        if (!ev) return ev;
        [ev.properties, ev.$set, ev.$set_once].forEach(function (o) {
          for (var k in o || {}) if (/(url|referrer)$/.test(k) && typeof o[k] === 'string') o[k] = o[k].split('#')[0];
        });
        return ev;
      },
    });
    ph.register({ source: 'website', site_lang: document.documentElement.lang || 'en', site_test: !live });
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var store = /apps\.apple\.com/.test(a.href) ? 'ios' : /play\.google\.com/.test(a.href) ? 'android' : null;
      if (store) ph.capture('store_click', { store: store, path: location.pathname, page_type: a.dataset.type, place: a.dataset.place });
    }, true);
  };
  document.head.appendChild(s);
})();
