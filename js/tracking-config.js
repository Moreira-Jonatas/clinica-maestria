// Configuração de rastreamento (preencha os IDs reais para ativar)
window.MAESTRIA_TRACKING = {
  GA4_ID: '',        // ex: 'G-XXXXXXXXXX'
  GTM_ID: '',        // ex: 'GTM-XXXXXXX'
  META_PIXEL_ID: ''  // ex: '1234567890'
};
(function(cfg){
  function loadScript(src, attrs){ var s=document.createElement('script'); s.async=true; s.src=src; if(attrs){ Object.keys(attrs).forEach(function(k){ s.setAttribute(k, attrs[k]); }); } document.head.appendChild(s); }
  if(cfg.GTM_ID){
    loadScript('https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(cfg.GTM_ID));
    window.dataLayer=window.dataLayer||[]; window.dataLayer.push({'gtm.start': new Date().getTime(), event:'gtm.js'});
  } else if(cfg.GA4_ID){
    loadScript('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(cfg.GA4_ID));
    window.dataLayer=window.dataLayer||[]; function gtag(){dataLayer.push(arguments);} window.gtag=gtag; gtag('js', new Date()); gtag('config', cfg.GA4_ID);
  }
  if(cfg.META_PIXEL_ID){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', cfg.META_PIXEL_ID); fbq('track', 'PageView');
  }
  // Evento simples de clique no WhatsApp (funciona com dataLayer/gtag/fbq quando configurados)
  document.addEventListener('click', function(e){
    var a=e.target.closest && e.target.closest('a[href*="wa.me"]'); if(!a) return;
    window.dataLayer=window.dataLayer||[]; window.dataLayer.push({event:'whatsapp_click', link_url:a.href});
    if(typeof window.gtag==='function') window.gtag('event','whatsapp_click',{link_url:a.href});
    if(typeof window.fbq==='function') window.fbq('trackCustom','WhatsAppClick',{link_url:a.href});
  });
})(window.MAESTRIA_TRACKING||{});
