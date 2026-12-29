// Parte do service worker que mostra os avisos dos amigos. Carregada pelo sw.js gerado (importScripts em vite.config.ts).
const FRASES = {
  corrida: ['te chamou para uma corrida!', 'Toque para aceitar. O convite vale por dois minutos.'],
  pedido: ['quer ser seu amigo no jogo', 'Toque para aceitar.'],
  aceito: ['aceitou seu pedido', 'Agora vocês já podem correr juntos.'],
  desafio: ['te deixou um desafio', 'Será que você arruma mais rápido?'],
  resposta: ['respondeu ao seu desafio', 'Venha ver quem ganhou.'],
  petisco: ['deixou um petisco na sua casinha', 'Vale uma estrela!'],
};
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch { /* aviso sem corpo: usa o texto geral */ }
  const f = FRASES[d.tipo], nome = typeof d.de === 'string' ? d.de.slice(0, 16) : 'Alguém';
  // o iPhone cancela a inscrição de quem recebe aviso e não mostra nada: sempre mostra
  e.waitUntil(self.registration.showNotification(f ? `${nome} ${f[0]}` : 'Tem novidade no jogo', {
    body: f ? f[1] : 'Toque para ver.', icon: 'icone-192.png', tag: `${d.tipo || 'geral'}:${nome}`, renotify: true, requireInteraction: d.tipo === 'corrida',
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(async l => {
    // com o jogo já aberto basta trazer para a frente: o convite chega pela conexão
    if (l[0]) { l[0].postMessage('amigos'); return l[0].focus(); }
    return self.clients.openWindow('./#amigos');
  }));
});
