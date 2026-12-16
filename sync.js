// Plancia Progetti: sincronizzazione e condivisione con Firebase.
// - utenti/<id>          i progetti dell'autore (solo l'autore può leggerli)
// - condivisi/<id>       un ramo condiviso (una voce con le sue sottofasi)
// - inviti/<email>       l'elenco dei rami condivisi con quella persona

const P = window.Plancia;
const M = window.PlanciaModel;
const cfg = window.PLANCIA_FIREBASE;
const V = '10.12.2';
const ADMIN = 'stade1998@gmail.com';
// script di Google (nel Gmail di Giacomo) che spedisce le email di invito con il testo di Plancia
const MAILER = 'https://script.google.com/macros/s/AKfycbzleim__gKKdz7JwqTvBPbCy_m4FlUnawmkMP0BftFfOVWpEArh8n6hwK1fNtn6aFy2/exec';

// tipo di dispositivo per le statistiche d'uso: computer oppure telefono/tablet
function dispositivo() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod|Android|Mobile/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'mobile';
  return 'pc';
}
const oggiISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

const MESSAGGI = {
  'auth/invalid-email': 'L’indirizzo email non è valido.',
  'auth/missing-password': 'Inserisci la password.',
  'auth/weak-password': 'La password deve avere almeno 6 caratteri.',
  'auth/email-already-in-use': 'Esiste già un account con questa email: usa “Accedi”.',
  'auth/invalid-credential': 'Email o password non corrette.',
  'auth/wrong-password': 'Email o password non corrette.',
  'auth/user-not-found': 'Nessun account con questa email: usa “Crea account”.',
  'auth/too-many-requests': 'Troppi tentativi. Attendi qualche minuto e riprova.',
  'auth/network-request-failed': 'Nessuna connessione. Riprova quando sei online.',
  'auth/operation-not-allowed': 'Questo tipo di accesso non è attivo nel progetto Firebase: per gli inviti automatici va attivato «Link via email» (vedi LEGGIMI).',
  'auth/quota-exceeded': 'Per oggi è stato raggiunto il limite di inviti automatici di Firebase. Riprova domani oppure scrivi tu l’email.',
  'auth/invalid-action-code': 'Il link non è più valido: forse è già stato usato. Accedi con la tua email e la password.',
  'auth/expired-action-code': 'Il link è scaduto. Accedi con la tua email e la password, oppure chiedi un nuovo invito.',
  'foto/grande': 'La foto è troppo grande: scegline un’altra.',
  'condividi/verifica': 'Per condividere serve l’email confermata: apri il link che ti abbiamo inviato, poi riprova. Se non lo trovi, chiedine uno nuovo dalle impostazioni.',
  'mailer/verifica': 'Per mandare inviti serve l’email confermata: apri il link che ti abbiamo inviato, poi riprova.',
  'mailer/limite': 'Hai raggiunto il numero massimo di inviti per oggi. Riprova domani oppure scrivi tu l’email.',
  'mailer/accesso': 'Il servizio degli inviti non ha riconosciuto il tuo account. Esci e rientra, poi riprova.',
  'mailer/condivisione': 'Questa persona non risulta ancora nella condivisione: attendi qualche secondo e riprova.',
  'mailer/rete': 'Il servizio degli inviti non risponde. Riprova tra poco oppure scrivi tu l’email.',
  'auth/unauthorized-continue-uri': 'L’indirizzo della Plancia non è tra i domini autorizzati in Firebase (vedi LEGGIMI).',
  'permission-denied': 'Firebase ha rifiutato l’operazione: controlla le regole di sicurezza indicate nel LEGGIMI.',
  'unavailable': 'Nessuna connessione: le modifiche restano su questo dispositivo e verranno inviate appena torni online.'
};
const msg = e => MESSAGGI[e && e.code] || ('Errore imprevisto' + (e && e.code ? ` (${e.code})` : '') + '. Riprova.');
const ora = () => new Date().toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });

async function avvia() {
  if (!P || !M) return;
  if (!cfg || !cfg.apiKey) { P.sync({ state: 'off' }); return; }

  let A, F, auth, db;
  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)
    ]);
    A = authMod; F = fsMod;
    const app = appMod.initializeApp(cfg);
    auth = A.getAuth(app);
    db = F.getFirestore(app);
  } catch (e) {
    P.sync({ state: 'err', message: 'Sincronizzazione non disponibile senza connessione: le modifiche restano su questo dispositivo.' });
    window.addEventListener('online', () => location.reload(), { once: true });
    return;
  }

  auth.languageCode = 'it';
  // arrivo da un invito automatico: il link dell'email fa entrare direttamente, con l'indirizzo già confermato
  if (A.isSignInWithEmailLink(auth, location.href)) {
    const q = new URLSearchParams(location.search);
    const inv = (() => { try { return JSON.parse(localStorage.getItem('plancia-invito') || 'null'); } catch (e) { return null; } })();
    const e = (q.get('invito') || (inv && inv.email) || '').trim().toLowerCase();
    const pulito = new URLSearchParams(); ['invito', 'da', 'p', 's', 'c'].forEach(k => { if (q.get(k)) pulito.set(k, q.get(k)); });
    if (e) {
      if (P.inviteBusy) P.inviteBusy(true);
      A.signInWithEmailLink(auth, e, location.href)
        .then(() => { if (P.inviteBusy) P.inviteBusy(false); })
        .catch(err => { if (P.inviteError) P.inviteError(msg(err)); });
    }
    history.replaceState(null, '', location.pathname + (pulito.toString() ? '?' + pulito : ''));
  }
  const ritorno = () => ({ url: location.origin + location.pathname });
  // con il ritorno alla Plancia; se il dominio non è autorizzato in Firebase, senza
  const conRitorno = async (fn, ...a) => { try { await fn(...a, ritorno()); } catch (e) { if (e && e.code === 'auth/unauthorized-continue-uri') await fn(...a); else throw e; } };

  let utente = null, email = '', ref = null, autore = true, confermato = false;
  let stopUser = null, stopInviti = null;
  const subsShare = {}, ultimoShare = {}, subsOspite = {};
  const timers = {}, inCorso = {}, ripeti = {};

  const stato = (state, message) => P.sync({ state, email, message, guest: !autore });

  // un'operazione alla volta per documento, con raccolta delle richieste ravvicinate
  function programma(key, fn, ms = 900) {
    clearTimeout(timers[key]);
    timers[key] = setTimeout(async () => {
      if (inCorso[key]) { ripeti[key] = true; return; }
      inCorso[key] = true;
      try { await fn(); } catch (e) { stato('err', msg(e)); }
      finally { inCorso[key] = false; if (ripeti[key]) { ripeti[key] = false; programma(key, fn, 300); } }
    }, ms);
  }

  /* ---------- progetti dell'autore ---------- */
  async function inviaUtente() {
    if (!ref || !autore) return;
    stato('wait', 'Invio delle modifiche…');
    const unito = await F.runTransaction(db, async tx => {
      const snap = await tx.get(ref);
      const remoto = snap.exists() ? snap.data() : {};
      const u = M.mergeState(P.getState(), { projects: remoto.projects || {}, deleted: remoto.deleted || {}, prefs: remoto.prefs || {} });
      tx.set(ref, M.clean({ projects: u.projects, deleted: u.deleted, prefs: u.prefs || {}, updatedAt: Date.now() }));
      return u;
    });
    P.apply(unito);
    // se nel frattempo sono state fatte altre modifiche, si inviano subito dopo
    if (!M.same(P.getState().projects, unito.projects)) programma('utente', inviaUtente, 300);
    stato('ok', `Ultima sincronizzazione alle ${ora()}.`);
    allineaCondivisi();
  }

  /* ---------- rami condivisi dall'autore ---------- */
  function membri(info) {
    const editors = [], readers = [];
    Object.entries(info.members || {}).forEach(([e, perm]) => (perm === 'edit' ? editors : readers).push(e));
    return { editors, readers };
  }
  async function inviaRamo(sid) {
    const info = P.ownedShares().find(s => s.sid === sid);
    if (!info || !utente) return;
    const rref = F.doc(db, 'condivisi', sid);
    const loc = P.subtree(info.pid, info.nodeId);
    if (!loc) return;
    const { editors, readers } = membri(info);
    const unito = await F.runTransaction(db, async tx => {
      const snap = await tx.get(rref);
      const r = snap.exists() ? snap.data() : null;
      const rNodes = r ? (r.nodes || []) : [], rDel = r ? (r.deletedNodes || {}) : {};
      const ids = new Set(rNodes.map(n => n.id).concat(Object.keys(rDel)));
      const locDel = {}; Object.entries(loc.deletedNodes).forEach(([k, t]) => { if (ids.has(k)) locDel[k] = t; });
      const m = M.mergeFlat(loc.nodes, rNodes, locDel, rDel);
      tx.set(rref, M.clean({ owner: utente.uid, ownerEmail: email, projTitle: loc.projTitle, projDrive: loc.projDrive || '', rootId: info.nodeId,
        editors, readers, nodes: m.list, deletedNodes: m.del, updatedAt: Date.now(), log: r ? (r.log || []) : [] }));
      return m;
    });
    P.applyShareOwner(sid, { nodes: unito.list, deletedNodes: unito.del });
  }
  // tiene allineati gli ascolti dei rami condivisi con quelli presenti nei dati
  function allineaCondivisi() {
    if (!utente || !autore) return;
    const attuali = P.ownedShares();
    const ids = new Set(attuali.map(s => s.sid));
    attuali.forEach(s => {
      if (subsShare[s.sid]) return;
      const rref = F.doc(db, 'condivisi', s.sid);
      subsShare[s.sid] = F.onSnapshot(rref, snap => {
        if (snap.metadata.hasPendingWrites) return;
        if (!snap.exists()) {
          // ramo ripristinato dopo un'eliminazione annullata: si ricrea con i suoi inviti
          programma('ramo:' + s.sid, async () => {
            await inviaRamo(s.sid);
            const info = P.ownedShares().find(x => x.sid === s.sid);
            if (info) await Promise.all(Object.keys(info.members || {}).map(e => F.setDoc(F.doc(db, 'inviti', e), { shares: F.arrayUnion(s.sid), da: email }, { merge: true })));
          }, 200);
          return;
        }
        const d = snap.data(); ultimoShare[s.sid] = d;
        P.applyShareOwner(s.sid, { nodes: d.nodes || [], deletedNodes: d.deletedNodes || {}, log: d.log || [] });
      }, e => stato('err', msg(e)));
    });
    // rami non più presenti (voce eliminata): si chiude la condivisione
    Object.keys(subsShare).forEach(async sid => {
      if (ids.has(sid)) return;
      subsShare[sid](); delete subsShare[sid];
      const d = ultimoShare[sid]; delete ultimoShare[sid];
      try {
        await F.deleteDoc(F.doc(db, 'condivisi', sid));
        const persone = d ? [...(d.editors || []), ...(d.readers || [])] : [];
        await Promise.all(persone.map(e => F.setDoc(F.doc(db, 'inviti', e), { shares: F.arrayRemove(sid) }, { merge: true })));
      } catch (e) { /* nessun problema se era già stato rimosso */ }
    });
  }

  /* ---------- statistiche d'uso (mai il contenuto dei progetti) ---------- */
  let statInizio = 0, statTimer = null;
  function statRef() { return utente ? F.doc(db, 'statistiche', utente.uid) : null; }
  async function registraUso() {
    const r = statRef(); if (!r) return;
    const dev = dispositivo(), chiave = 'plancia-stat-' + utente.uid + '-' + oggiISO();
    let nuova = true; try { nuova = sessionStorage.getItem(chiave) !== '1'; sessionStorage.setItem(chiave, '1'); } catch (e) {}
    const creato = utente.metadata && utente.metadata.creationTime ? Date.parse(utente.metadata.creationTime) : null;
    const dati = { email, creato, ultimo: Date.now(), ultimoDisp: dev, installata: !!(matchMedia('(display-mode: standalone)').matches || navigator.standalone),
      versione: P.version || '', conteggi: P.usageCounts ? P.usageCounts() : {}, giorni: F.arrayUnion(oggiISO() + '|' + dev) };
    if (nuova) { dati.aperture = { [dev]: F.increment(1) }; dati.ore = { [String(new Date().getHours())]: F.increment(1) }; }
    try { await F.setDoc(r, dati, { merge: true }); } catch (e) {}
  }
  async function salvaTempo() {
    const r = statRef(); if (!r || !statInizio) return;
    const min = Math.min(60, (Date.now() - statInizio) / 60000); statInizio = document.hidden ? 0 : Date.now();
    if (min < 0.15) return;
    const fz = P.drainUsage ? P.drainUsage() : {}, funzioni = {};
    Object.entries(fz).forEach(([k, n]) => { funzioni[k] = F.increment(n); });
    const dati = { minuti: { [dispositivo()]: F.increment(Math.round(min * 10) / 10) }, ultimo: Date.now() };
    if (Object.keys(funzioni).length) dati.funzioni = funzioni;
    try { await F.setDoc(r, dati, { merge: true }); } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) salvaTempo(); else { statInizio = Date.now(); registraUso(); } });
  window.addEventListener('pagehide', salvaTempo);

  window.PlanciaSync = {
    // immagini delle fasi: un documento per immagine, perché il documento dei progetti resti leggero
    get canImg() { return !!utente; },
    async putImg(id, data) { if (!utente) return false; await F.setDoc(F.doc(db, 'immagini', id), { owner: utente.uid, full: data.full, thumb: data.thumb, w: data.w || 0, h: data.h || 0, t: Date.now() }); return true; },
    async getImg(id) { if (!utente) return null; const s = await F.getDoc(F.doc(db, 'immagini', id)); return s.exists() ? s.data() : null; },
    async delImg(id) { if (!utente) return; await F.deleteDoc(F.doc(db, 'immagini', id)).catch(() => {}); },
    isAdmin() { return !!utente && email === ADMIN; },
    async loadStats() {
      const snap = await F.getDocs(F.collection(db, 'statistiche'));
      const out = []; snap.forEach(d => out.push(Object.assign({ uid: d.id }, d.data()))); return out;
    },
    get user() { return utente ? { email, uid: utente.uid, owner: autore, verified: utente.emailVerified || confermato } : null; },
    // chi apre il link personale dell'invito dimostra di ricevere le email a quell'indirizzo
    async confirmInvite(sid, code) {
      if (!utente) return false;
      await F.setDoc(F.doc(db, 'conferme', utente.uid + '__' + sid), { email, sid: String(sid), code: String(code), t: Date.now() });
      // segno personale: dimostra che questo account riceve le email al suo indirizzo (serve per leggere gli inviti e salvare il profilo)
      await F.setDoc(F.doc(db, 'confermati', utente.uid), { email, sid: String(sid), t: Date.now() }).catch(() => {});
      confermato = true; try { localStorage.setItem('plancia-confermato-' + utente.uid, '1'); } catch (x) {}
      P.syncUser({ email, uid: utente.uid, guest: !autore });
      Object.values(subsOspite).forEach(f => f()); Object.keys(subsOspite).forEach(k => delete subsOspite[k]);
      ascoltaInviti();
      return true;
    },
    message: msg,
    // profilo: nome e foto (piccola, già ridotta) visibili a chi condivide con te
    async getProfile(e) {
      e = String(e || '').trim().toLowerCase(); if (!utente || !e) return null;
      const sn = await F.getDoc(F.doc(db, 'profili', e));
      return sn.exists() ? { name: String(sn.data().name || ''), photo: String(sn.data().photo || '') } : {};
    },
    async saveProfile(pr) {
      if (!utente || !email) throw { code: 'not-signed-in' };
      const photo = String(pr.photo || ''); if (photo.length > 60000) throw { code: 'foto/grande' };
      await F.setDoc(F.doc(db, 'profili', email), { name: String(pr.name || '').slice(0, 40), photo, t: Date.now() });
    },
    // accesso dalla schermata dell'invito
    async signUp(e, pw) { const cred = await A.createUserWithEmailAndPassword(auth, String(e).trim(), pw); try { await conRitorno(A.sendEmailVerification, cred.user); } catch (x) {} },
    async signIn(e, pw) { await A.signInWithEmailAndPassword(auth, String(e).trim(), pw); },
    async resetPass(e) { await conRitorno(A.sendPasswordResetEmail, auth, String(e).trim()); },
    async signOut() { await A.signOut(auth); },
    async resendVerify() { if (utente) await conRitorno(A.sendEmailVerification, utente); },
    // dopo la conferma dell'email: si aggiorna il profilo e il permesso, poi si cercano i condivisi
    async checkVerified() {
      if (!utente) return false;
      await utente.reload(); await utente.getIdToken(true);
      P.syncUser({ email, uid: utente.uid, guest: !autore });
      if (utente.emailVerified) { Object.values(subsOspite).forEach(f => f()); Object.keys(subsOspite).forEach(k => delete subsOspite[k]); ascoltaInviti(); }
      return utente.emailVerified;
    },
    // invito automatico: Firebase manda all'invitato un'email con il link che lo fa entrare
    async sendInvite(pid, nodeId, e, titolo, intero, perm, soloLink) {
      e = String(e || '').trim().toLowerCase();
      if (!utente || !autore) throw { code: 'not-owner' };
      if (!utente.emailVerified) throw { code: 'condividi/verifica' };
      const sid = utente.uid + '_' + (nodeId === '__all' ? 'P' + pid : nodeId);
      // codice personale dell'invito: lo legge solo Firebase, per riconoscere chi apre il link
      const code = Array.from(crypto.getRandomValues(new Uint8Array(18)), b => b.toString(36).padStart(2, '0')).join('').slice(0, 24);
      await F.setDoc(F.doc(db, 'codici', sid + '__' + e), { code, t: Date.now() });
      const u = new URL(location.origin + location.pathname);
      u.searchParams.set('invito', e); u.searchParams.set('da', email); if (titolo) u.searchParams.set('p', titolo);
      u.searchParams.set('s', sid); u.searchParams.set('c', code);
      if (soloLink) return u.toString();
      if (MAILER && /^https:/.test(MAILER)) {
        let r;
        try {
          const idToken = await utente.getIdToken();
          const res = await fetch(MAILER, { method: 'POST', body: JSON.stringify({ idToken, sid, to: e, title: titolo, whole: !!intero, perm, link: u.toString() }) });
          r = await res.json();
        } catch (x) { throw { code: 'mailer/rete' }; }
        if (!r || !r.ok) throw { code: 'mailer/' + ((r && r.errore) || 'rete') };
        return;
      }
      await A.sendSignInLinkToEmail(auth, e, { url: u.toString(), handleCodeInApp: true });
    },
    async share(pid, nodeId, e, perm) {
      e = String(e || '').trim().toLowerCase();
      if (!utente || !autore) throw { code: 'not-owner' };
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw { code: 'auth/invalid-email' };
      if (!utente.emailVerified) throw { code: 'condividi/verifica' };
      // la cartella intera (tutto il progetto) ha un identificativo suo, legato al progetto
      const sid = utente.uid + '_' + (nodeId === '__all' ? 'P' + pid : nodeId);
      P.setShareMember(pid, nodeId, sid, e, perm);
      await inviaRamo(sid);
      await F.setDoc(F.doc(db, 'inviti', e), { shares: F.arrayUnion(sid), da: email }, { merge: true });
      allineaCondivisi();
    },
    async setPerm(pid, nodeId, e, perm) {
      const info = P.ownedShares().find(s => s.nodeId === nodeId && s.pid === pid); if (!info) return;
      P.setShareMember(pid, nodeId, info.sid, e, perm);
      await inviaRamo(info.sid);
    },
    async remove(pid, nodeId, e) {
      e = String(e || '').trim().toLowerCase();
      const info = P.ownedShares().find(s => s.nodeId === nodeId && s.pid === pid); if (!info) return;
      const rimasti = P.removeShareMember(pid, nodeId, e);
      await F.setDoc(F.doc(db, 'inviti', e), { shares: F.arrayRemove(info.sid) }, { merge: true });
      if (rimasti) await inviaRamo(info.sid);
      else { await F.deleteDoc(F.doc(db, 'condivisi', info.sid)).catch(() => {}); if (subsShare[info.sid]) { subsShare[info.sid](); delete subsShare[info.sid]; } }
    },
    pushGuest(sid) { programma('ospite:' + sid, () => inviaOspite(sid), 700); },
    // cartelle condivise: commenti, risposte rapide e chi è dentro adesso
    watchFolders(sids) { seguiCartelle(sids || []); },
    setPresence(sid) { presenza(sid || null); },
    async postActivity(sid, a) {
      if (!utente) throw { code: 'not-signed-in' };
      const d = { n: String(a.n), k: a.k === 'r' ? 'r' : 'c', e: email, t: Date.now() };
      if (d.k === 'c') d.x = String(a.x || '').slice(0, 600); else d.r = String(a.r || '').slice(0, 30);
      if (d.k === 'r') return F.setDoc(F.doc(db, 'condivisi', sid, 'attivita', 'r_' + d.n + '_' + utente.uid), d);
      return F.addDoc(F.collection(db, 'condivisi', sid, 'attivita'), d);
    },
    async removeActivity(sid, id) { if (utente) await F.deleteDoc(F.doc(db, 'condivisi', sid, 'attivita', id)); },
    // pillole del giorno scritte dall'amministratore: le leggono tutti, le scrive solo lui
    async savePill(p) {
      if (!utente || email !== ADMIN) throw { code: 'permission-denied' };
      const d = M.clean({ tipo: String(p.tipo || 'normativa'), titolo: String(p.titolo || '').slice(0, 120), testo: String(p.testo || '').slice(0, 600),
        fonte: String(p.fonte || '').slice(0, 200), link: String(p.link || '').slice(0, 400), img: String(p.img || ''), data: String(p.data || ''), attiva: p.attiva !== false, t: Date.now() });
      if (d.img.length > 300000) throw { code: 'foto/grande' };
      if (p.id) await F.setDoc(F.doc(db, 'pillole', p.id), d); else await F.addDoc(F.collection(db, 'pillole'), d);
    },
    async deletePill(id) { if (utente && email === ADMIN) await F.deleteDoc(F.doc(db, 'pillole', id)); },
    async inviteLink(pid, nodeId, e, titolo) { return this.sendInvite(pid, nodeId, e, titolo, false, '', true); }
  };

  /* ---------- attività nelle cartelle condivise ---------- */
  const subsAtt = {}, subsPres = {};
  let presSid = null, presTimer = null, stopPillole = null;
  function seguiCartelle(sids) {
    if (!utente) return;
    const want = new Set(sids);
    want.forEach(sid => {
      if (subsAtt[sid]) return;
      subsAtt[sid] = F.onSnapshot(F.query(F.collection(db, 'condivisi', sid, 'attivita'), F.orderBy('t', 'desc'), F.limit(300)),
        snap => P.activity && P.activity(sid, snap.docs.map(d => Object.assign({ id: d.id }, d.data()))), () => { if (subsAtt[sid]) { subsAtt[sid](); delete subsAtt[sid]; } });
      subsPres[sid] = F.onSnapshot(F.collection(db, 'condivisi', sid, 'presenza'), snap => {
        const m = {}; snap.docs.forEach(d => { const x = d.data(); if (x.e && x.t) m[String(x.e).toLowerCase()] = x.t; });
        P.presence && P.presence(sid, m);
      }, () => { if (subsPres[sid]) { subsPres[sid](); delete subsPres[sid]; } });
    });
    Object.keys(subsAtt).forEach(sid => { if (!want.has(sid)) { subsAtt[sid](); delete subsAtt[sid]; if (subsPres[sid]) { subsPres[sid](); delete subsPres[sid]; } } });
  }
  function fermaCartelle() {
    Object.values(subsAtt).forEach(f => f()); Object.keys(subsAtt).forEach(k => delete subsAtt[k]);
    Object.values(subsPres).forEach(f => f()); Object.keys(subsPres).forEach(k => delete subsPres[k]);
    clearInterval(presTimer); presSid = null;
    if (stopPillole) { stopPillole(); stopPillole = null; }
  }
  function presenza(sid) {
    if (!utente) return;
    const prev = presSid; presSid = sid; clearInterval(presTimer);
    if (prev && prev !== sid) F.deleteDoc(F.doc(db, 'condivisi', prev, 'presenza', utente.uid)).catch(() => {});
    if (!sid) return;
    const battito = () => { if (!document.hidden && presSid === sid) F.setDoc(F.doc(db, 'condivisi', sid, 'presenza', utente.uid), { e: email, t: Date.now() }).catch(() => {}); };
    battito(); presTimer = setInterval(battito, 60000);
  }
  document.addEventListener('visibilitychange', () => { if (!utente || !presSid) return; if (document.hidden) F.deleteDoc(F.doc(db, 'condivisi', presSid, 'presenza', utente.uid)).catch(() => {}); else F.setDoc(F.doc(db, 'condivisi', presSid, 'presenza', utente.uid), { e: email, t: Date.now() }).catch(() => {}); });
  function ascoltaPillole() {
    if (stopPillole) stopPillole();
    stopPillole = F.onSnapshot(F.collection(db, 'pillole'), snap => P.pills && P.pills(snap.docs.map(d => Object.assign({ id: d.id }, d.data()))), () => {});
  }

  /* ---------- rami condivisi con me ---------- */
  async function inviaOspite(sid) {
    const loc = P.guestState(sid); if (!loc || loc.perm !== 'edit') return;
    const rref = F.doc(db, 'condivisi', sid);
    stato('wait', 'Invio delle modifiche…');
    const unito = await F.runTransaction(db, async tx => {
      const snap = await tx.get(rref);
      if (!snap.exists()) throw { code: 'not-found' };
      const r = snap.data();
      const m = M.mergeFlat(loc.nodes, r.nodes || [], loc.deletedNodes, r.deletedNodes || {});
      const log = (r.log || []).slice(-19);
      if (loc.action) log.push({ t: Date.now(), who: email, what: loc.action });
      tx.update(rref, M.clean({ nodes: m.list, deletedNodes: m.del, updatedAt: Date.now(), log }));
      return m;
    });
    P.applyGuest(sid, { nodes: unito.list, deletedNodes: unito.del });
    stato('ok', `Ultima sincronizzazione alle ${ora()}.`);
  }
  function ascoltaInviti() {
    if (stopInviti) stopInviti();
    // senza email confermata si vedono solo le condivisioni aperte dal link personale dell'invito
    if (!utente.emailVerified && !confermato) P.sync({ state: 'err', email, guest: !autore, message: 'Conferma la tua email con il link che ti abbiamo inviato, poi ricarica la pagina per vedere ciò che è condiviso con te.' });
    stopInviti = F.onSnapshot(F.doc(db, 'inviti', email), snap => {
      const sids = snap.exists() ? (snap.data().shares || []) : [];
      sids.forEach(sid => {
        if (subsOspite[sid]) return;
        subsOspite[sid] = F.onSnapshot(F.doc(db, 'condivisi', sid), s => {
          if (s.metadata.hasPendingWrites) return;
          if (!s.exists()) { P.setGuestShare(sid, null); return; }
          const d = s.data();
          if (d.owner === utente.uid) return;
          P.setGuestShare(sid, Object.assign({}, d, { perm: (d.editors || []).includes(email) ? 'edit' : 'read' }));
        }, () => { delete subsOspite[sid]; P.setGuestShare(sid, null); });
      });
      Object.keys(subsOspite).forEach(sid => { if (!sids.includes(sid)) { subsOspite[sid](); delete subsOspite[sid]; P.setGuestShare(sid, null); } });
    }, () => {});
  }

  /* ---------- accesso ---------- */
  P.onLocalChange(pids => {
    if (!ref) return;
    if (autore) programma('utente', inviaUtente);
    P.ownedShares().filter(s => !pids || pids.includes(s.pid)).forEach(s => programma('ramo:' + s.sid, () => inviaRamo(s.sid)));
  });
  window.addEventListener('online', () => { if (ref && autore) programma('utente', inviaUtente, 100); });

  A.onAuthStateChanged(auth, u => {
    if (stopUser) { stopUser(); stopUser = null; }
    if (stopInviti) { stopInviti(); stopInviti = null; }
    Object.values(subsShare).forEach(f => f()); Object.keys(subsShare).forEach(k => delete subsShare[k]);
    Object.values(subsOspite).forEach(f => f()); Object.keys(subsOspite).forEach(k => delete subsOspite[k]);
    fermaCartelle();
    utente = u; email = u ? String(u.email || '').toLowerCase() : ''; ref = null; autore = true; confermato = false;
    P.syncUser(u ? { email, uid: u.uid } : null);
    if (!u) { P.clearGuest(); stato('out'); return; }
    // invito già riconosciuto in passato su un altro dispositivo
    try { confermato = localStorage.getItem('plancia-confermato-' + u.uid) === '1'; } catch (x) {}
    // conferma dell'email fatta in un'altra scheda: si aggiorna lo stato prima di cercare i condivisi
    if (!u.emailVerified) u.reload().then(() => u.getIdToken(true)).then(() => { if (u.emailVerified && utente === u) { P.syncUser({ email, uid: u.uid, guest: !autore }); ascoltaInviti(); } }).catch(() => {});
    ref = F.doc(db, 'utenti', u.uid);
    stato('wait', 'Allineamento con il tuo account…');
    let primo = true;
    stopUser = F.onSnapshot(ref, snap => {
      if (snap.metadata.hasPendingWrites) return;
      const remoto = snap.exists() ? snap.data() : {};
      const r = { projects: remoto.projects || {}, deleted: remoto.deleted || {}, prefs: remoto.prefs || {} };
      const loc = P.getState();
      const unito = M.mergeState(loc, r);
      const daInviare = !M.same(M.mergeState(r, { projects: {} }).projects, unito.projects) || (primo && !snap.exists());
      P.apply(unito);
      if (primo && autore) { statInizio = Date.now(); registraUso(); clearInterval(statTimer); statTimer = setInterval(() => { if (!document.hidden) salvaTempo(); }, 5 * 60 * 1000); }
      primo = false;
      if (daInviare) programma('utente', inviaUtente, 200);
      else stato('ok', `Ultima sincronizzazione alle ${ora()}.`);
      allineaCondivisi();
    }, e => {
      if (e && e.code === 'permission-denied') {
        // account ospite: si vedono solo i rami condivisi con questa persona
        autore = false; ref = F.doc(db, 'utenti', u.uid);
        P.syncUser({ email, uid: u.uid, guest: true });
        stato('ok', 'Account ospite: vedi e modifichi solo ciò che è condiviso con te. I tuoi progetti personali restano su questo dispositivo.');
      } else stato('err', msg(e));
    });
    ascoltaInviti(); ascoltaPillole();
  });

  // modulo di accesso
  const emailEl = document.getElementById('au-email');
  const pass = document.getElementById('au-pass');
  document.getElementById('authform').addEventListener('submit', async e => {
    e.preventDefault();
    stato('out', 'Accesso in corso…');
    try { await A.signInWithEmailAndPassword(auth, emailEl.value.trim(), pass.value); pass.value = ''; }
    catch (err) { stato('out', msg(err)); }
  });
  document.getElementById('au-create').addEventListener('click', async () => {
    if (!emailEl.value.trim() || pass.value.length < 6) { stato('out', 'Scrivi email e una password di almeno 6 caratteri, poi premi di nuovo “Crea account”.'); return; }
    stato('out', 'Creazione dell’account…');
    try {
      const cred = await A.createUserWithEmailAndPassword(auth, emailEl.value.trim(), pass.value); pass.value = '';
      try { await A.sendEmailVerification(cred.user); } catch (e) {}
      if (P.accountCreated) P.accountCreated();
    } catch (err) { stato('out', msg(err)); }
  });
  document.getElementById('au-reset').addEventListener('click', async () => {
    if (!emailEl.value.trim()) { stato('out', 'Scrivi prima la tua email nel campo qui sopra.'); return; }
    try { await A.sendPasswordResetEmail(auth, emailEl.value.trim()); stato('out', 'Ti abbiamo inviato un’email per scegliere una nuova password.'); }
    catch (err) { stato('out', msg(err)); }
  });
  document.getElementById('sync-now').addEventListener('click', () => { if (autore) programma('utente', inviaUtente, 0); else location.reload(); });
  document.getElementById('sync-logout').addEventListener('click', async () => {
    await A.signOut(auth);
    stato('out', 'Sei uscito: i progetti restano su questo dispositivo, ma non si sincronizzano più finché non accedi di nuovo.');
  });
}

avvia();
