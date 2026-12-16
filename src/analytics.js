'use strict';

if (['boomrap.cat','boomrap-cat.vercel.app'].includes(location.hostname)) {
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', function (event) {
    const page = new URL(event.url, location.origin);
    return { ...event, url: page.origin + page.pathname };
  });
  const analytics = document.createElement('script');
  analytics.defer = true;
  analytics.src = '/_vercel/insights/script.js';
  document.head.appendChild(analytics);
}
