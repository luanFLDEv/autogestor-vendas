// Pixel da Meta: só carrega se houver ID (CONFIG.metaPixelId). Sem ID, as funções não fazem nada.
let ligado = false;

export function iniciarPixel(id) {
  if (ligado || !id || typeof window === 'undefined') return;
  ligado = true;
  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */
  window.fbq('init', id);
  window.fbq('track', 'PageView');
}

export function eventoPixel(nome, dados) {
  if (!ligado || typeof window.fbq !== 'function') return;
  try { window.fbq('track', nome, dados); } catch { /* bloqueador de anúncios */ }
}

// Dispara uma única vez quando a seção aparece na tela (ex.: ViewContent na oferta)
export function observarUmaVez(id, fn) {
  const el = typeof document !== 'undefined' && document.getElementById(id);
  if (!el || typeof IntersectionObserver === 'undefined') return undefined;
  const obs = new IntersectionObserver((entradas) => {
    if (entradas.some((e) => e.isIntersecting)) { fn(); obs.disconnect(); }
  }, { threshold: 0.35 });
  obs.observe(el);
  return () => obs.disconnect();
}
