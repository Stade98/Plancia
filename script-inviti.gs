// Plancia: invio delle email di invito dal tuo Gmail.
// Plancia chiama questo script quando premi «Invia l'invito». Lo script controlla che la richiesta
// arrivi da un account Plancia vero (con il suo token di accesso) e poi spedisce l'email.

var API_KEY = 'AIzaSyAsvyHJN7WFBA2XP-5ZXYYLcMt97LF7KfM';            // la stessa di config.js
var SITO = 'https://stade98.github.io/Plancia/';                   // gli inviti possono puntare solo qui
var MAX_GIORNO = 30;                                                // inviti al giorno per ogni account
var MAX_TOTALE = 60;                                                // inviti al giorno in tutto, da tutti gli account insieme
var PROGETTO = 'plancia-a4e81';                                     // il progetto Firebase

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    var mitt = utente_(d.idToken);
    if (!mitt) return risposta_({ ok: false, errore: 'accesso' });
    // solo chi ha confermato la propria email può mandare inviti: nessuno scrive a nome di un indirizzo non suo
    if (mitt.emailVerified !== true) return risposta_({ ok: false, errore: 'verifica' });
    var to = String(d.to || '').trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) return risposta_({ ok: false, errore: 'email' });
    var link = String(d.link || '');
    if (link.indexOf(SITO) !== 0) return risposta_({ ok: false, errore: 'link' });
    // si invita solo chi compare davvero in una condivisione creata da chi scrive
    if (!condiviso_(d.idToken, String(d.sid || ''), mitt.localId, to)) return risposta_({ ok: false, errore: 'condivisione' });
    if (!contatore_(mitt.localId)) return risposta_({ ok: false, errore: 'limite' });
    if (!contatoreTotale_()) return risposta_({ ok: false, errore: 'limite' });
    var titolo = String(d.title || 'un progetto').slice(0, 120);
    var intero = !!d.whole, modifica = d.perm !== 'read';
    var da = mitt.email;
    var oggetto = da + ' ti ha condiviso «' + titolo + '» su Plancia';
    GmailApp.sendEmail(to, oggetto, testo_(da, titolo, intero, modifica, link), {
      name: 'Plancia', replyTo: da, htmlBody: html_(da, titolo, intero, modifica, link)
    });
    return risposta_({ ok: true });
  } catch (err) {
    console.error(err);
    return risposta_({ ok: false, errore: 'interno' });
  }
}

function doGet() { return risposta_({ ok: true, servizio: 'inviti di Plancia' }); }

// il token di accesso di Firebase viene verificato da Google: se è valido restituisce l'account
function utente_(idToken) {
  if (!idToken) return null;
  var r = UrlFetchApp.fetch('https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=' + API_KEY, {
    method: 'post', contentType: 'application/json', payload: JSON.stringify({ idToken: idToken }), muteHttpExceptions: true
  });
  if (r.getResponseCode() !== 200) return null;
  var u = (JSON.parse(r.getContentText()).users || [])[0];
  if (!u || !u.email) return null;
  return u;
}

// legge la condivisione con le credenziali di chi scrive: Firestore la mostra solo al suo autore
function condiviso_(idToken, sid, uid, to) {
  if (!sid || sid.indexOf(uid + '_') !== 0) return false;
  var r = UrlFetchApp.fetch('https://firestore.googleapis.com/v1/projects/' + PROGETTO + '/databases/(default)/documents/condivisi/' + encodeURIComponent(sid), {
    headers: { Authorization: 'Bearer ' + idToken }, muteHttpExceptions: true
  });
  if (r.getResponseCode() !== 200) return false;
  var f = JSON.parse(r.getContentText()).fields || {};
  if (!f.owner || f.owner.stringValue !== uid) return false;
  var elenco = function (k) { return ((f[k] && f[k].arrayValue && f[k].arrayValue.values) || []).map(function (v) { return v.stringValue; }); };
  return elenco('editors').concat(elenco('readers')).indexOf(to) >= 0;
}

function contatore_(uid) {
  var p = PropertiesService.getScriptProperties();
  var k = 'n_' + uid + '_' + Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyyMMdd');
  var n = Number(p.getProperty(k) || 0);
  if (n >= MAX_GIORNO) return false;
  p.setProperty(k, String(n + 1));
  return true;
}

function contatoreTotale_() {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var p = PropertiesService.getScriptProperties();
    var k = 'tot_' + Utilities.formatDate(new Date(), 'Europe/Rome', 'yyyyMMdd');
    var n = Number(p.getProperty(k) || 0);
    if (n >= MAX_TOTALE) return false;
    p.setProperty(k, String(n + 1));
    return true;
  } finally { lock.releaseLock(); }
}

function risposta_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function esc_(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

function testo_(da, titolo, intero, modifica, link) {
  return 'Ciao,\n\n' + da + ' ti ha condiviso ' + (intero ? 'il progetto' : 'la fase') + ' «' + titolo + '» su Plancia' +
    (modifica ? ', e puoi anche modificarlo.' : ', in sola lettura.') + '\n\n' +
    'Plancia è un’app per organizzare i progetti in ambiti, fasi e sottofasi, con scadenze, una linea del tempo e il riepilogo della settimana. ' +
    'Funziona dal browser, sul telefono e sul computer, e si può installare come un’app.\n\n' +
    'Per vederlo serve un account Plancia: aprire il link non basta.\n' +
    '1. Apri questo link (è solo per te): ' + link + '\n' +
    '2. Plancia ti chiede di creare l’account: la tua email è già inserita, scegli una password di almeno 6 caratteri.\n' +
    '3. Il progetto compare subito nella tua Plancia, nel riquadro «Condivisi con me».\n\n' +
    'Se hai già un account Plancia con questo indirizzo, al punto 2 scegli «Ho già un account» e accedi.\n\n' +
    'Per qualsiasi domanda rispondi a questa email: arriva a ' + da + '.\n';
}

function html_(da, titolo, intero, modifica, link) {
  var img = function (f) { return SITO + f; };
  var cosa = intero ? 'il progetto' : 'la fase';
  var perm = modifica ? 'Puoi spuntare, aggiungere e modificare le voci: ogni modifica arriva a tutti in pochi secondi.' : 'Puoi consultarlo in sola lettura: vedi ogni modifica in pochi secondi.';
  var p = 'margin:0 0 14px;font-size:15px;line-height:1.55;color:#3a3a3c';
  var h = 'margin:28px 0 10px;font-size:18px;font-weight:600;color:#1d1d1f';
  var passo = function (n, t) {
    return '<tr><td valign="top" style="padding:0 12px 12px 0"><div style="width:26px;height:26px;border-radius:13px;background:#2a56c6;color:#fff;font-size:13px;font-weight:600;line-height:26px;text-align:center">' + n + '</div></td>' +
      '<td style="padding:3px 0 12px;font-size:15px;line-height:1.5;color:#3a3a3c">' + t + '</td></tr>';
  };
  return '<!doctype html><html><body style="margin:0;padding:0;background:#f2f2f0">' +
  '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f0"><tr><td align="center" style="padding:28px 12px">' +
  '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;border:1px solid #e6e6e3;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Helvetica,Arial,sans-serif">' +
  '<tr><td style="padding:28px 30px 8px">' +
    '<table role="presentation" cellpadding="0" cellspacing="0"><tr><td><img src="' + img('icon-192.png') + '" width="44" height="44" alt="" style="display:block;border-radius:11px"></td>' +
    '<td style="padding-left:12px;font-size:17px;font-weight:600;color:#1d1d1f">Plancia</td></tr></table>' +
    '<p style="margin:22px 0 6px;font-size:13px;color:#2a56c6;font-family:Menlo,Consolas,monospace">Condiviso con te</p>' +
    '<h1 style="margin:0 0 14px;font-size:26px;line-height:1.2;font-weight:600;color:#1d1d1f">' + esc_(da) + ' ti ha condiviso ' + cosa + ' «' + esc_(titolo) + '»</h1>' +
    '<p style="' + p + '">È come una cartella in comune: ' + (intero ? 'vedi tutte le fasi, anche quelle che verranno aggiunte dopo.' : 'vedi la fase con tutte le sue sottofasi.') + ' ' + perm + '</p>' +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:22px 0 8px"><tr><td style="border-radius:12px;background:#2a56c6">' +
    '<a href="' + esc_(link) + '" style="display:inline-block;padding:14px 26px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none">Apri l’invito</a></td></tr></table>' +
    '<p style="margin:0 0 4px;font-size:13px;color:#8e8e93">Il pulsante è personale: apre la registrazione con il tuo indirizzo già inserito.</p>' +
    '<h2 style="' + h + '">Per entrare servono due minuti</h2>' +
    '<p style="' + p + '">Per vedere ' + cosa + ' serve un account Plancia: aprire il link non basta.</p>' +
    '<table role="presentation" cellpadding="0" cellspacing="0">' +
      passo(1, 'Premi <b>Apri l’invito</b>.') +
      passo(2, 'Plancia ti chiede di creare l’account: la tua email è già inserita, scegli una password di almeno 6 caratteri. Se hai già un account Plancia, scegli <b>Ho già un account</b> e accedi.') +
      passo(3, 'Fatto: ' + cosa + ' compare nella tua Plancia, nel riquadro <b>Condivisi con me</b>.') +
    '</table>' +
    '<h2 style="' + h + '">Che cos’è Plancia</h2>' +
    '<p style="' + p + '">Un posto unico per i propri progetti: ambiti, fasi e sottofasi, scadenze, una linea del tempo che mostra cosa arriva e il riepilogo della settimana. Puoi usarla anche per i tuoi progetti, che restano privati finché non decidi di condividerli.</p>' +
    '<img src="' + img('promo-email-apertura.gif') + '" width="540" alt="Il Tabellone di Plancia" style="display:block;width:100%;max-width:540px;height:auto;border-radius:12px;border:1px solid #e6e6e3;margin:6px 0 18px">' +
    '<p style="' + p + '">Funziona dal browser, <b>sul telefono e sul computer</b>, senza scaricare nulla dagli store, e si può installare come un’app.</p>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 10px"><tr>' +
      '<td width="68%" valign="bottom" style="padding-right:10px"><img src="' + img('promo-email-computer.jpg') + '" width="360" alt="Plancia sul computer" style="display:block;width:100%;height:auto;border-radius:10px;border:5px solid #1d1d1f"></td>' +
      '<td width="32%" valign="bottom"><img src="' + img('promo-email-telefono.jpg') + '" width="160" alt="Plancia sul telefono" style="display:block;width:100%;height:auto;border-radius:18px;border:5px solid #1d1d1f"></td>' +
    '</tr></table>' +
  '</td></tr>' +
  '<tr><td style="padding:18px 30px 26px;border-top:1px solid #eeeeec;font-size:13px;line-height:1.5;color:#8e8e93">' +
    'Ti scrive Plancia per conto di ' + esc_(da) + '. Per qualsiasi domanda rispondi a questa email: arriva direttamente a ' + esc_(da) + '.' +
  '</td></tr></table></td></tr></table></body></html>';
}
