/**
 * CLÍNICA MAESTRIA - TRACKING & CONVERSION SCRIPT
 * Rastreamento de Tráfego Pago (Google Ads / Meta Ads / GTM / UTMs)
 * Otimizado para máxima conversão no WhatsApp (19) 99648-2242
 */

(function () {
  'use strict';

  // Configuração padrão
  const CLINIC_WHATSAPP = '5519996482242';

  // Inicializa dataLayer do Google Tag Manager se não existir
  window.dataLayer = window.dataLayer || [];

  // Captura e armazena parâmetros de tráfego pago (UTMs e IDs de clique)
  function getTrafficParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const trackingKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];
    const currentParams = {};

    trackingKeys.forEach(key => {
      const val = urlParams.get(key);
      if (val) {
        currentParams[key] = val;
        try {
          sessionStorage.setItem('maestria_' + key, val);
        } catch (e) {}
      } else {
        try {
          const stored = sessionStorage.getItem('maestria_' + key);
          if (stored) currentParams[key] = stored;
        } catch (e) {}
      }
    });

    return currentParams;
  }

  // Gera o link de WhatsApp com mensagem contextual e parâmetros de campanha
  window.generateWhatsAppUrl = function (customMessage, category) {
    const params = getTrafficParams();
    let text = customMessage || 'Olá! Vim pelo site da Clínica Maestria e gostaria de agendar uma consulta.';

    // Adiciona código de origem se houver anúncio (útil para o atendente saber a campanha)
    if (params.utm_source) {
      text += ` [Origem: ${params.utm_source}`;
      if (params.utm_campaign) text += ` / ${params.utm_campaign}`;
      text += `]`;
    }

    const encodedText = encodeURIComponent(text);
    return `https://wa.me/${CLINIC_WHATSAPP}?text=${encodedText}`;
  };

  // Disparo centralizado de eventos de conversão
  window.trackConversion = function (eventName, eventData) {
    const params = getTrafficParams();
    const payload = {
      event: eventName,
      conversion_time: new Date().toISOString(),
      ...params,
      ...eventData
    };

    // 1. Google Tag Manager / GA4
    window.dataLayer.push(payload);

    // 2. Meta Pixel (se instalado)
    if (typeof window.fbq === 'function') {
      window.fbq('track', eventName === 'whatsapp_click' ? 'Lead' : 'Contact', {
        content_name: eventData?.service || 'Contato Clinica Maestria',
        content_category: eventData?.category || 'Atendimento'
      });
    }

    // 3. Google Ads gtag (se instalado)
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: 'AW-CONVERSION_ID', // O cliente só precisa preencher se usar tag direta
        event_callback: function () {}
      });
    }

    console.log('[Tracking Maestria]', eventName, payload);
  };

  // Liga os botões de WhatsApp e contato automaticamente
  document.addEventListener('DOMContentLoaded', function () {
    const params = getTrafficParams();

    // Atualiza links com classe 'btn-whatsapp' ou atributo 'data-whatsapp-track'
    document.querySelectorAll('[data-whatsapp]').forEach(el => {
      const service = el.getAttribute('data-whatsapp') || 'Geral';
      const customMsg = el.getAttribute('data-msg') || `Olá! Gostaria de agendar uma consulta sobre ${service} na Clínica Maestria.`;
      
      el.setAttribute('href', window.generateWhatsAppUrl(customMsg, service));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');

      el.addEventListener('click', function () {
        window.trackConversion('whatsapp_click', {
          service: service,
          element_id: el.id || 'whatsapp_btn',
          page_path: window.location.pathname
        });
      });
    });

    // Rastreia cliques em telefone comum
    document.querySelectorAll('a[href^="tel:"]').forEach(el => {
      el.addEventListener('click', function () {
        window.trackConversion('phone_call_click', {
          phone: el.getAttribute('href'),
          page_path: window.location.pathname
        });
      });
    });
  });
})();
