(function(){
  'use strict';
  var key = 'haseentech-theme';
  var theme = 'dark';
  try {
    var saved = window.localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') theme = saved;
    else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) theme = 'light';
  } catch (error) {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) theme = 'light';
  }
  document.documentElement.setAttribute('data-theme', theme);
})();
