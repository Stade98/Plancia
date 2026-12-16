# Plancia

Web app per seguire progetti, fasi e sottofasi annidate senza limite, con scadenze e orari, urgenze, note, link, voci ricorrenti, condivisione e sincronizzazione tra dispositivi. Funziona anche senza connessione e si installa sul telefono e sul computer come un'app. Ogni persona può creare il proprio account e avere i propri progetti, separati da quelli degli altri.

## Contenuto della cartella

| File | A cosa serve |
|---|---|
| `index.html` | L'app vera e propria |
| `modello.js` | Gestione dei dati e unione delle modifiche |
| `sync.js` | Sincronizzazione e condivisione |
| `icone.js` | Icone automatiche di ambiti e progetti |
| `config.js` | Collegamento al progetto Firebase (già compilato) |
| `sw.js` | Funzionamento senza connessione e notifiche |
| `manifest.webmanifest` | Nome, colori, icone e scorciatoie per l'installazione |
| `icons/` | Icone dell'app (anche le sei varianti) |
| `manifest-*.webmanifest` | Dati di installazione per ciascuna icona |
| `promo-*.webp` | Schermate della presentazione per chi riceve una condivisione |
| `regole-firestore.txt` | Regole di sicurezza da copiare in Firebase |
| `LEGGIMI.md` | Queste istruzioni |

## 1. Aggiornare l'app su GitHub

1. Apri il repository `plancia` su github.com.
2. Premi **Add file** e poi **Upload files**.
3. Trascina i file ricevuti, compresa la cartella `icons` se è nel pacchetto. Quelli con lo stesso nome vengono sostituiti.
4. Premi **Commit changes** e attendi uno o due minuti.
5. Su ogni dispositivo chiudi del tutto l'app e riaprila due volte: la prima scarica la versione nuova, la seconda la mostra.

Il repository è pubblico: si vede il codice dell'app, non i dati. **Non caricare mai** nel repository i backup (.json) o gli elenchi per Excel (.csv).

## 2. Aggiornare le regole di sicurezza di Firebase

Necessario con questa versione, perché ora ogni persona può avere il proprio account. Si fa una sola volta.

1. Apri **console.firebase.google.com** ed entra nel progetto **Plancia**.
2. Menu a sinistra: **Firestore Database**, scheda **Regole**.
3. Apri il file `regole-firestore.txt`, copia tutto il testo e incollalo al posto di quello presente. Non c'è più nessuna email da sostituire.
4. Premi **Pubblica**.

Queste regole stabiliscono che:
- i progetti di ogni account li vede e li modifica solo chi lo possiede;
- chi riceve una condivisione vede soltanto la voce condivisa con lui, e solo dopo aver confermato la propria email;
- chi ha il permesso di modifica può cambiare le voci di quel ramo, ma non i permessi né la condivisione.

## 3. Far usare la Plancia ad amici e compagni di corso

L'indirizzo è lo stesso. Ognuno:
1. apre l'indirizzo della Plancia sul telefono e la aggiunge alla schermata Home (su iPhone: Condividi, poi «Aggiungi alla schermata Home»);
2. segue il tutorial iniziale;
3. in **Impostazioni → Account** preme **Crea account** con la propria email e una password;
4. conferma l'email con il link ricevuto (serve per vedere ciò che altri condividono con lui).

Ognuno ha i propri progetti. Il primo account resta il tuo: i tuoi dati non cambiano.

Da sapere prima di invitare altre persone:
- **Riservatezza.** I dati sono conservati su Firebase, nel tuo progetto. Come amministratore puoi tecnicamente vederli dalla console. Va detto a chi usa l'app, e nessuno deve inserire dati di pazienti o informazioni sanitarie che permettano di identificare qualcuno (è scritto anche nel tutorial).
- **Costi.** Il piano gratuito di Firebase (Spark) basta per un gruppo di amici: decine di migliaia di letture e scritture al giorno. Se un giorno il limite venisse superato, la sincronizzazione si ferma fino al giorno dopo; l'app continua a funzionare sul dispositivo e non viene addebitato nulla, perché il piano gratuito non ha una carta collegata.
- **Password dimenticata.** Ognuno la reimposta da solo con «Password dimenticata?» nelle impostazioni.

## 4. Come si usa

**Sezioni.** Sul telefono la barra in basso porta a *Tabellone*, *Oggi*, *Calendario* e *Impostazioni*; il tasto **+** al centro aggiunge. Sul computer le stesse sezioni sono nella barra a sinistra, con l'elenco degli ambiti, e il progetto aperto compare nel pannello a destra.

**Tabellone.** I progetti sono raccolti per ambito, ciascuno con la linea di avanzamento e l'indicazione più importante (ritardo, urgenza, prossima scadenza). Gli ambiti e i progetti si ordinano da soli in base alla scadenza più vicina; con **Riordina** puoi trascinarli e scegliere un ordine personale. Tirando verso il basso il Tabellone si apre la ricerca.

**Bolle compatte o estese.** Sopra gli ambiti il selettore **Compatta / Estesa** sceglie quanto mostrare. In *Estesa* ogni progetto mostra tutte le sue fasi e sottofasi, con il cerchio per completarle, le date e l'avanzamento delle fasi con sottofasi; la freccia accanto a una fase la chiude o la riapre. In *Compatta* resta solo l'indicazione più importante. Sul computer le bolle si incastrano a mattoncini, senza spazi vuoti.

**Linea del tempo.** In cima al Tabellone una riga per ogni ambito mostra le scadenze sul calendario, con la linea di oggi:
- **segni rossi**: urgenti o in ritardo (quelli in ritardo pulsano e stanno sul bordo sinistro);
- **rombo**: scadenza dell'intero progetto (traguardo);
- **punto pieno**: fase principale o fase con sottofasi;
- **punto piccolo**: singola voce;
- **capsula**: impegno su più giorni;
- **numero**: più impegni nello stesso giorno o in giorni vicini; il cerchio tratteggiato a destra conta quelli oltre il periodo visibile.

Si sceglie il periodo (**2 sett.**, **Mese**, **3 mesi**) e si possono mostrare solo gli **Importanti** (urgenti, ritardi, fasi principali, traguardi). Sul computer, passando sopra un ambito la riga si apre come una bolla con un binario per ogni progetto; passando sopra un segno compare il dettaglio con progetto, fase, orario e il cerchio per completare la voce. Sul telefono si fa lo stesso toccando. Toccando il titolo la linea si riduce a una riga; la scelta resta salvata.

**Progetto.** Tocca un progetto per aprirlo. In alto trovi ambito, titolo, avanzamento e nota; sotto, le fasi con le sottofasi. Il campo in fondo aggiunge una fase. Con **Riordina** sposti le voci; con **⋯** trovi le azioni sul progetto (urgente, fissa in alto, scadenza, ambito, icona, nota, duplica, modello, archivia, elimina). Per tornare indietro tocca la freccia o scorri dal bordo sinistro dello schermo.

**Immagini nelle fasi.** Dal menu della voce scegli **Aggiungi immagine** (fino a 12 per fase); sul computer puoi anche trascinare le immagini sulla voce. Compaiono come miniature sotto il titolo e, nel Tabellone esteso, con una piccola icona. Toccando una miniatura si apre il visore: scorri di lato per passare alla successiva, trascina in basso o tocca fuori per chiudere; in alto ci sono **Salva o condividi** ed **Elimina** (con «Annulla» per qualche secondo). Le immagini vengono ridotte a 1600 pixel e salvate su questo dispositivo; con l'account vanno anche su Firebase, una per documento, e le vede anche chi riceve la condivisione della fase. Per questo nelle regole di Firestore c'è il blocco `immagini`: dopo l'aggiornamento vanno ripubblicate.

**Pressione prolungata.** Tenendo premuta una voce, questa si stringe leggermente, poi si solleva sopra lo sfondo sfocato con il menu accanto; se il menu non entra, la voce sale per fargli spazio. Alzando il dito non si preme per errore la voce del menu che si trova sotto.

**Spostare le fasi come cartelle.** Ogni fase, con tutte le sue sottofasi, si sposta in due modi:
- dal menu della voce (tieni premuto, o **⋯** sul computer) scegli **Sposta in…**: compare l'elenco delle fasi del progetto come cartelle, più gli altri progetti (tocca la freccia per vederne le fasi). Scegli dove metterla, oppure il primo livello di un progetto;
- con **Riordina**, accanto alla maniglia compaiono due tasti: **↳** mette la voce dentro quella sopra, **↰** la porta fuori dalla fase che la contiene.

Una fase che contiene una condivisione resta nel suo progetto, per non interrompere la condivisione.

**Stato delle voci.** Il cerchio indica solo se una voce è fatta o no. Una voce con sottofasi è completata quando lo sono tutte; toccando il suo cerchio si completano (o si riaprono) tutte insieme. Due etichette facoltative si attivano solo dove servono:
- **In corso**, per ciò su cui stai lavorando (compare anche nel Tabellone accanto al progetto);
- **In attesa**, per ciò che dipende da altri.

**Gesti sul telefono:**
- **Scorri una voce verso destra**: fatta (o riaperta).
- **Scorri verso sinistra**: compaiono *In corso* e *Altro*; scorrendo fino in fondo si attiva *In corso*.
- **Tieni premuta** una voce o un progetto: menu con tutte le azioni (completa, in corso, in attesa, urgente, scadenza e orario, sottofase, nota, link, assegna, concentrazione, al calendario, condividi, elimina).
- **Tocca il titolo** o la nota per modificarli.

Sul computer: tasto destro o i tre puntini che compaiono passando sopra una voce.

**Inserimento rapido.** Scrivendo un titolo puoi aggiungere «oggi», «domani», «dopodomani», un giorno della settimana, una data («12/11») o un orario («14:30», «ore 9») per la scadenza, e «!» per l'urgenza. Esempio: `Prova generale venerdì 15:00 !`.

**Tasto +.** Crea un *Progetto* (con ambito, scadenza e modello), una *Voce* in un progetto esistente o un *Appunto*. Gli appunti compaiono in cima al Tabellone; con **Sposta** li porti nel progetto giusto.

**Calendario.** La scheda *Calendario* (sul telefono nella barra in basso, sul computer nella barra laterale) mostra tutto il mese, nello stile del Calendario di Apple: in ogni giorno compaiono i titoli degli impegni come piccole etichette (azzurre le scadenze, piene quelle dei progetti, rosse quelle in ritardo, barrate le completate); oggi è il cerchio colorato. Tocca un giorno per vederne gli impegni sotto il calendario; senza selezione compaiono tutte le scadenze del mese. Si cambia mese con le frecce o scorrendo di lato. La ricerca si apre con la lente accanto al titolo del Tabellone o tirando il Tabellone verso il basso.

**Proposte.** In *Impostazioni → Proposte* chiunque usi l'app può inviare un'idea, un problema o un progetto. Il messaggio arriva per email all'autore tramite FormSubmit (servizio gratuito, senza account); se chi scrive indica la propria email, basta premere «Rispondi».

**Sorprese.** La Plancia nasconde qualche easter egg. Non sono elencati da nessuna parte: si trovano per caso.

**Data e orario.** Dal menu di una voce, *Data e orario* permette di indicare un solo giorno oppure, con *Più giorni*, un intervallo dal… al…; l'orario può essere *dalle… alle…*, oppure si attiva *Tutto il giorno*. Gli impegni su più giorni compaiono in ogni giorno del calendario e nella scheda Oggi finché sono in corso; il ritardo si calcola sulla data di fine.

**Disposizione libera (computer).** In alto nel Tabellone scegli *Griglia* oppure *Libera*. Con *Libera* prendi un ambito dal titolo e trascinalo in qualunque punto: si solleva, si inclina seguendo il movimento, si aggancia ai bordi degli altri ambiti e, se lo posi sopra un altro, quello scivola più in basso. Le posizioni restano salvate su quel computer; *Metti in ordine* le risistema in automatico. Sul telefono, in modalità *Riordina*, ciò che trascini segue il dito e gli altri elementi scivolano al loro posto.

**Ambiti richiudibili.** Nel Tabellone tocca il nome di un ambito per chiuderlo o riaprirlo: da chiuso mostra una riga di riepilogo (avanzamento, urgenze, prossima scadenza). L'app ricorda la scelta anche dopo giorni. *Chiudi tutti* / *Apri tutti* agisce su tutti insieme; l'interruttore *Ambiti richiudibili* in *Impostazioni → Aspetto* attiva o disattiva la funzione.

**Icona.** Al primo accesso, nella scheda *Il tuo stile*, e poi da *Impostazioni → Personale → Icona* si sceglie l'icona tra sei scene e una serie di simboli; compare all'apertura e nell'app. Sulla schermata Home del telefono possono andare le sei scene: per cambiarla lì, togli l'app dalla Home e aggiungila di nuovo (su iPhone accedi prima al tuo account, perché l'app reinstallata riparte vuota).

**Schermata Home.** Al primo accesso dal telefono una guida illustrata (iPhone o Android) mostra come aggiungere la Plancia alla schermata Home; si riapre da *Impostazioni → Guida*.

**Colore del tema.** In *Impostazioni → Aspetto → Colore* scegli tra blu, azzurro, verde, arancione, rosso, rosa, viola e grafite; cambiano anche gli aloni dello sfondo. Il colore si sincronizza con l'account.

**Guida passo passo.** Al primo avvio, dopo le schede introduttive, una guida accompagna sull'app vera: illumina il punto da toccare e spiega ogni passaggio, dalla creazione del primo progetto al menu delle azioni. Si può riavviare quando si vuole da *Impostazioni → Guida*.

**Tocco sugli ambiti.** Tutta la bolla di un ambito è cliccabile: si apre il progetto più vicino al punto toccato.

**Avvisi a isola.** Gli avvisi compaiono in alto come una capsula nera che si allarga e si richiude, con un'animazione diversa per ogni evento (voce completata, progetto concluso, «In corso», eliminazione con il conto alla rovescia per *Annulla*). In *Concentrazione*, **Riduci** lascia il timer attivo in una piccola capsula con l'anello di avanzamento: toccala per riaprirlo.

**Altre funzioni:** voci ricorrenti (si ripianificano quando le completi), modalità Concentrazione con timer, riepilogo della settimana, modelli, duplica, archivio, annulla dopo un'eliminazione, scorciatoie tenendo premuta l'icona dell'app.

**Suoni.** Brevi e discreti; si disattivano in Impostazioni. Su iPhone seguono l'interruttore silenzioso e la vibrazione non è disponibile per le app web.

## 5. Condividere

Nella pagina di ogni progetto c'è il pulsante **Condividi** (le due persone, in alto accanto a ⋯). Da lì condividi **tutto il progetto** con un'email, scegliendo *Può modificare* o *Solo lettura*, oppure **una sola fase**. Serve aver fatto l'accesso all'account; chi riceve deve accedere con la stessa email e confermarla. Si può condividere anche tenendo premuta una voce e scegliendo *Condividi*.

### Dettagli

1. Accedi al tuo account in Impostazioni.
2. Tieni premuta la voce da condividere, a qualunque livello, e scegli **Condividi**.
3. Scrivi l'email della persona, scegli **Può modificare** oppure **Solo lettura** e premi **Invita**.
4. La persona crea un account con quella stessa email (punto 3), lo conferma e ricarica la pagina: la voce compare in **Condivisi con me**.

La persona vede solo quel ramo (la voce e le sue sottofasi). Con il permesso di modifica può cambiare stati, note e date, e aggiungere o eliminare sottofasi, ma non può eliminare la voce condivisa né condividerla a sua volta. Le modifiche si uniscono voce per voce, quindi più persone possono lavorare insieme senza sovrascriversi. Nella pagina del ramo compare l'ultima modifica fatta e da chi.

## 6. Plancia amministratore

Solo l'account **stade1998@gmail.com** vede in *Impostazioni* la voce **Plancia amministratore**. Mostra: numero di account, attivi oggi, in 7 e in 30 giorni, nuovi account, quanti tornano dopo la prima settimana, utenti attivi giorno per giorno divisi fra PC e smartphone, aperture, minuti e persone per tipo di dispositivo, ore di utilizzo, funzioni più usate, numeri dei contenuti, versioni in uso, colori scelti e l'elenco degli account (esportabile per Excel).

Per ogni account si registrano solo statistiche d'uso: aperture, minuti, giorni di utilizzo, tipo di dispositivo, se l'app è installata e quanti progetti e voci ci sono. Mai il contenuto dei progetti. I dati partono dalla versione 24. Per vederli serve aver incollato in Firebase le regole aggiornate di `regole-firestore.txt` (punto 2).

## 6b. Impostazioni

**Account** (accesso, sincronizzazione, uscita), **Personale** (nome per il saluto, titolo dell'animazione di apertura), **Aspetto** (tema, suoni), **Ambiti** (icona di ogni ambito), **Modelli**, **Avvisi** (notifiche, anticipo, scadenze nel calendario), **Copie di sicurezza**, **Aspetto** comprende anche il colore del tema; **Guida** (guida passo passo, schede introduttive, installa).

## 7. Avvisi

- **Notifiche dell'app:** arrivano quando apri l'app e mentre è aperta.
- **Avvisi garantiti:** *Aggiungi le scadenze al calendario* scarica un file che inserisce le scadenze nel calendario del telefono con un promemoria. Ogni voce con una data ha anche *Al calendario* nel suo menu. Se cambi le date, esporta di nuovo: le voci già presenti vengono aggiornate.

## 8. Copie di sicurezza

Anche con la sincronizzazione attiva, conviene scaricare ogni tanto un **backup (.json)** e conservarlo sul computer. **Importa un backup** aggiunge i progetti del backup a quelli presenti. **Elenco per Excel** produce una tabella con tutte le voci.

## 9. Attivare le proposte (una sola volta)

La prima proposta inviata dall'app non arriva subito (l'app lo segnala): FormSubmit manda all'indirizzo dell'autore un'email intitolata «Action Required: Activate FormSubmit». Apri quella email e premi **Activate Form**. Da quel momento le proposte arrivano normalmente. Conviene fare tu stesso la prima prova da *Impostazioni → Proposte*. Se l'email di attivazione non arriva, controlla Spam e Promozioni; se l'invio non riesce (per esempio per un blocco delle pubblicità nel browser), l'app offre il pulsante *Invia con l'app di posta*, che prepara lo stesso messaggio.

Se un domani preferisci che l'indirizzo non compaia nel codice pubblico, dopo l'attivazione FormSubmit fornisce un codice alternativo da usare al posto dell'email: basta chiederlo nella prossima versione.

## 10. Aggiornamenti futuri

Per una nuova versione ripeti il punto 1. Il file `config.js` contiene il collegamento a Firebase: se un pacchetto futuro ne contenesse uno vuoto, non caricarlo. I dati salvati non vengono toccati.

## Aspetto (versione 29, passata unslop)

L'aspetto è stato rivisto con la skill unslop di Damir Sokolovsky (CC BY 4.0), con una via di mezzo rispetto al vetro originale:
- il vetro resta su barra laterale, barra in basso, menu e fogli; le schede stanno su una superficie piena e lo sfondo è neutro, senza aloni colorati;
- titoli meno pesanti, nessuna etichetta in maiuscolo spaziato;
- date, percentuali e conteggi in cifre monospaziate e allineate;
- il colore principale resta per azioni e selezione; le date sono testo discreto e diventano rosse solo se in ritardo; i conteggi urgenti sono numeri rossi senza pallino;
- il riepilogo della settimana mostra etichetta, numero e confronto con la settimana prima;
- animazioni con un rimbalzo più contenuto e nessuna animazione in ciclo su ciò che non è dal vivo.

## Aspetto (versione 32)

Il radar della versione 31 è stato tolto.

Il Tabellone ha un nuovo stile. Il carattere è Instrument Sans, con date e cifre in Fragment Mono. Le sezioni non sono più schede con l'ombra: le separa una linea sottile. Il menu laterale non ha più l'effetto vetro e il pulsante «Nuovo» è scuro. I comandi del Tabellone (Compatta, Estesa, Griglia, Mese, Tutti) sono testo, e la scelta attiva è sottolineata. Il blu di base è più profondo.

Ogni ambito ha il suo colore. Lo stesso colore compare nel pallino del menu, nelle corsie della linea del tempo, nel titolo dell'ambito e nelle barre di avanzamento dei suoi progetti. Università, Congressi, Politica sanitaria, Lavoro e Tutor Università hanno un colore fisso; gli altri ambiti ne ricevono uno stabile in base al nome. Il rosso resta per ciò che è urgente o in ritardo.

Nella linea del tempo, il prossimo impegno ha un alone che pulsa piano. Nel riepilogo della settimana c'è una barra per ogni giorno: indica quante voci hai completato quel giorno, e la giornata migliore è in blu.

Quando apri il Tabellone gli elementi entrano con un rimbalzo. Il titolo parte grande e si assesta. Le cifre si ingrandiscono e tornano alla misura giusta. Gli ambiti arrivano da sinistra, dal basso e da destra. I segni della linea del tempo sbocciano e le barre crescono dal basso. Durante le modifiche la pagina resta ferma, per non distrarre. Con «Riduci movimento» attivo nel sistema le animazioni non partono.

L'ordine e la posizione di ambiti, progetti e fasi non sono cambiati.

**Riquadri.** Riepilogo, pillola, linea del tempo e ambiti sono riquadri bianchi con un bordo sottile su un fondo appena grigio (nel tema scuro, grigio scuro su nero), così le sezioni si distinguono bene.

**Pillola del giorno.** Sotto il riepilogo della settimana compare ogni giorno una voce di Wikipedia in italiano legata a un argomento dei tuoi progetti. L'argomento si prende dai titoli dei progetti e delle fasi ancora aperti; le parole troppo generiche («Bozza», «Revisione», «Esame», «Viaggio» e simili) vengono saltate. La voce viene mostrata solo se il suo titolo ha almeno una parola in comune con l'argomento. Il testo è il riassunto ufficiale della voce, accorciato a due o tre frasi, con il collegamento alla fonte. «Un'altra» passa all'argomento successivo; la crocetta nasconde la pillola fino al giorno dopo. Serve la connessione: senza rete la pillola non compare.

**Apertura.** Le animazioni sono più marcate: il titolo parte molto grande e sfocato, il riepilogo arriva da sinistra, la pillola si ribalta dall'alto, la linea del tempo sale dal basso, gli ambiti arrivano da tre direzioni con una leggera rotazione, le fasi scendono a cascata e anche le voci del menu laterale entrano una dopo l'altra.

## Condivisione come cartella (versione 33)

**Tutto il progetto.** Da «Condividi» un progetto si condivide per intero, come una cartella in comune. Chi riceve vede il progetto con tutte le fasi, anche quelle aggiunte dopo, e le modifiche arrivano a tutti in pochi secondi. L'ambito resta solo tuo. Per ogni persona scegli «Può modificare» o «Solo lettura», e puoi cambiare il permesso o togliere la persona in qualsiasi momento dalla stessa finestra. Anche un progetto ancora vuoto si può condividere. Se quella persona riceveva già singole fasi dello stesso progetto, le copie separate vengono tolte, perché ora le vede dentro la cartella. Sul Tabellone, accanto al nome di un progetto condiviso compare una piccola icona con due persone. Resta possibile condividere una sola fase con le sue sottofasi.

**Email di invito.** Plancia non invia email da sola. Dopo aver condiviso compare «Avvisa per email», che apre la tua app di posta con l'invito già scritto: cos'è Plancia, che cosa è stato condiviso, con quale permesso e i passaggi per aprirlo (indirizzo, accesso con l'email invitata, conferma dell'email, riquadro «Condivisi con me»).

**Presentazione per chi riceve.** Quando una persona riceve la sua prima condivisione, e non usa già Plancia per progetti propri, vede una breve presentazione in quattro schermate: chi le ha condiviso cosa e con quale permesso; che cos'è Plancia, con l'animazione vera del Tabellone; il fatto che funziona sul telefono e sul computer, con le schermate vere e la guida per installarla; l'invito a usarla anche per i propri progetti. Si può saltare in qualsiasi momento con «Salta», si scorre col dito o con le frecce, e compare una volta sola. Dalle Impostazioni si può rivedere con «Presentazione di Plancia».

Le schermate della presentazione sono nei file promo-apertura.webp, promo-computer.webp e promo-telefono.webp, ricavati dall'app vera con progetti di esempio (nessun dato personale). Vanno caricati su GitHub insieme agli altri file.

Aggiorna Plancia su tutti i tuoi dispositivi: le versioni precedenti non conoscono la condivisione dell'intero progetto.

## Inviti (versione 35)

**Account obbligatorio per chi è invitato.** Il link dell'invito apre Plancia su una schermata che non si può saltare: «Passo 1 di 2» crea l'account (l'email invitata è già inserita, basta scegliere una password di almeno 6 caratteri; chi ha già un account sceglie «Accedi»), «Passo 2 di 2» chiede di confermare l'indirizzo dal link ricevuto e di premere «Ho confermato». Solo dopo si apre la Plancia, con la presentazione. Chi arriva da un invito parte dalla propria Plancia vuota, senza il progetto di esempio e senza il tutorial. Se si entra con un indirizzo diverso da quello invitato, Plancia lo segnala e propone di uscire e rientrare con quello giusto. La schermata obbligatoria vale solo per chi arriva da un invito: chi usa Plancia senza account continua a farlo.

**Condivisi con me.** Ciò che è condiviso con te sta in un riquadro a parte in cima al Tabellone, con il bordo blu, separato dai tuoi progetti. Ogni progetto condiviso indica chi lo ha condiviso e se puoi modificarlo.

**Invio automatico dell'invito.** Nella finestra «Condividi», sotto ogni persona c'è il pulsante «Invia l'invito». Firebase manda a quella persona un'email con un link personale: aprendolo entra direttamente in Plancia con il suo indirizzo, senza scegliere una password e senza dover confermare l'email. Accanto resta «Scrivi tu l'email», che apre la tua app di posta con un messaggio già scritto e i passaggi spiegati uno per uno.

Il piano gratuito di Firebase (Spark) consente al massimo 5 email di questo tipo al giorno per tutto il progetto. Oltre il limite Plancia lo segnala e propone «Scrivi tu l'email». Il testo dell'email automatica lo scrive Firebase e non si può personalizzare: contiene il nome pubblico del progetto e il link.

### Da fare una volta nella console di Firebase (progetto plancia-a4e81)

1. **Authentication → Sign-in method → Email/Password**: attiva anche «Link via email (accesso senza password)» e salva. Senza questo il pulsante «Invia l'invito» risponde che l'accesso non è attivo.
2. **Authentication → Settings → Authorized domains**: controlla che ci sia `stade98.github.io`; se manca, aggiungilo.
3. **Authentication → Templates**: imposta la lingua dei modelli su italiano, così anche le email di Firebase arrivano in italiano.
4. **Impostazioni progetto → Generali → Nome pubblico**: scrivi «Plancia». È il nome che compare nelle email inviate da Firebase.

Le regole di sicurezza non cambiano.

## Email di invito dal tuo Gmail (versione 36)

«Invia l'invito» non usa più l'email automatica di Firebase. Plancia chiama un piccolo script di Google Apps Script, «Plancia inviti», sull'account stadevan@gmail.com, che spedisce l'invito dal tuo Gmail. Così l'email arriva a qualsiasi indirizzo (Gmail, Yahoo, unifi e gli altri), il mittente si chiama «Plancia» e le risposte arrivano a chi ha condiviso.

L'email contiene: chi ha condiviso cosa e con quale permesso; il pulsante «Apri l'invito»; i passaggi per entrare; una breve presentazione di Plancia con l'animazione del Tabellone e le schermate di computer e telefono (i file promo-email-*.jpg e promo-email-apertura.gif, da caricare su GitHub).

Il link dell'invito è personale: contiene un codice che solo chi riceve l'email conosce. Chi lo apre crea l'account (o accede) e vede subito ciò che gli è stato condiviso, senza dover confermare l'email una seconda volta. Il codice vale solo per quella condivisione. Chi entra senza il link deve invece confermare l'email come prima.

Lo script controlla che la richiesta arrivi da un account Plancia e che la persona invitata compaia davvero in una condivisione creata da chi invia; accetta solo link verso stade98.github.io/Plancia e consente al massimo 30 inviti al giorno per account. Google consente a sua volta agli script di un account Gmail gratuito al massimo 100 destinatari al giorno.

Le regole di sicurezza di Firestore sono cambiate (nuove raccolte «codici» e «conferme», più la raccolta «immagini» che mancava): sono già pubblicate. Il testo aggiornato è in regole-firestore.txt. Il codice dello script è in script-inviti.gs, solo come copia di riferimento.

## Collegamenti nelle note (versione 37)

Gli indirizzi web scritti nelle note dei progetti e delle fasi diventano collegamenti: toccandoli si aprono in una nuova scheda, senza entrare in modifica. Valgono sia gli indirizzi che iniziano con http:// o https:// sia quelli che iniziano con www. La punteggiatura finale (punto, virgola, parentesi) resta fuori dal collegamento. Per modificare la nota si tocca il testo fuori dal collegamento; il testo salvato resta esattamente quello scritto.

## Chi ha fatto cosa nelle cartelle condivise (versione 38)

Nei progetti e nelle fasi condivisi (e solo lì) ogni voce mostra sotto il titolo chi l'ha aggiunta e, se qualcuno l'ha cambiata dopo, chi l'ha cambiata e che cosa: il titolo, lo stato, la data, l'urgenza, la nota, il link, l'assegnazione, la ripetizione, le immagini o la posizione. Accanto compare da quanto tempo. Ogni persona ha un pallino colorato con l'iniziale; «tu» indica le tue modifiche. Lo stato di una fase che cambia da solo, perché sono state completate le sue sottofasi, non viene attribuito a nessuno.

Per le voci create prima di questa versione l'autore si ricava dal registro della condivisione (le ultime 20 operazioni). Se lì non compare, viene indicato chi ha creato la cartella, perché quelle voci c'erano già quando è stata condivisa. Le modifiche vengono registrate da questa versione in poi.

Le cartelle condivise hanno un bordo colorato attorno a tutte le fasi, con la scritta «Cartella condivisa con N persone» (o «da» chi l'ha condivisa, per chi la riceve). Una singola fase condivisa ha il bordo attorno a sé e a tutte le sue sottofasi. I progetti non condivisi non cambiano.

## Condivise più sobrie (versione 39)

Disegno preparato in Subframe (pagina «Cartella condivisa» del progetto Plancia) e riportato nell'app. La cartella o la fase condivisa ha una sola linea di colore sottile, senza alone e senza sfondo. Sopra compare una scritta semplice con i nomi: «Condivisa con Tiziana Lala» per chi condivide, «Condivisa da …» per chi riceve. Sotto ogni voce: «Aggiunta da Tiziana Lala · data cambiata da te · 1 h fa». I nomi si ricavano dalla parte dell'indirizzo email prima della chiocciola. Anche il riquadro «Condivisi con me» sul Tabellone è più sobrio.

## Sicurezza (versione 65)

- Le voci che arrivano dalle cartelle condivise passano da un controllo: i loro identificativi possono contenere solo lettere, cifre e pochi segni, e ogni valore inserito negli attributi della pagina viene protetto. Così chi può modificare una cartella condivisa non può far eseguire codice nel browser degli altri membri.
- Il link di una voce si apre solo se inizia con http:// o https://.
- Condividere e mandare inviti richiede l'email confermata, sia nell'app sia nello script degli inviti (script-inviti.gs). Lo script ha anche un tetto complessivo di inviti al giorno (MAX_TOTALE) e non rimanda più al browser i dettagli degli errori interni.
- Regole di Firestore (regole-firestore.txt): l'amministratore deve avere l'email confermata; leggere i propri inviti e impostare nome e foto del profilo richiede l'email confermata oppure l'apertura del link personale di un invito (nuova raccolta «confermati»); il campo «da» degli inviti può contenere solo l'indirizzo confermato di chi invita. Dopo ogni modifica di questo file le regole vanno incollate e pubblicate nella console di Firebase; dopo ogni modifica di script-inviti.gs va pubblicata una nuova versione dello script.
- Tolti dal repository i file non più usati (vecchie copie di index, modello e sw, aggiornamento.zip e alcune immagini di prova), che GitHub Pages continuava a pubblicare.

## Figurina più curata (versione 64)

- Arto dietro più scuro per dare profondità, mani tonde, scarpe orientate, cinque acconciature (corti, lunghi, raccolti, ricci, cappellino), sedie sotto il bacino nelle pose sedute, respiro leggero a riposo (disattivato con «Riduci movimento»).

## La figurina del giorno (versione 63)

- Nuovo file figurina.js: un omino disegnato in SVG, 24 attività per 16 tavolozze, più un dettaglio di stagione. Ogni giorno dell'anno ha la sua combinazione, sempre la stessa per quella data. Compare in cima al Tabellone; toccandola fa un saltello con tre note calde e mostra la frase del giorno.
- Corretto un errore: dalla versione 55 sw.js era vuoto (lo script di aggiornamento della versione lo sovrascriveva prima di leggerlo), quindi l'app non si conservava più per l'uso senza rete. Ripristinato e aggiunto figurina.js all'elenco dei file.

## Cartella Drive visibile a tutti (versione 62)

- Il link della cartella Drive del progetto viaggia con la condivisione (campo projDrive del documento condiviso, scritto solo dal proprietario): chi riceve la cartella vede lo stesso tasto grande sotto il titolo. Le regole Firestore non cambiano: gli invitati non possono modificare questo campo.
- Tasto più grande: 84 punti di altezza, icona di 56.

## Apertura morbida e suoni caldi ovunque (versione 61)

- Riaprendo l'app senza schermata iniziale, Tabellone, barra laterale e progetto restano nascosti (con un puntino che respira al centro) finché i disegni causati dalla sincronizzazione non si fermano per 300 ms, al massimo 1,6 s; poi compaiono una volta sola con dissolvenza e sfocatura che si scioglie.
- Tutti i suoni dell'interfaccia (tocco, scelta, menu, trascinamento, apertura e chiusura, aggiunta, in corso, riapertura, invio, vetro) sono ora della famiglia calda: note di feltro, colpi sordi, soffi filtrati.

## Apertura fluida e tasto Drive grande (versione 60)

- All'apertura più aggiornamenti di sincronizzazione arrivano mentre il Tabellone entra; prima ogni nuovo disegno faceva ripartire le animazioni di ingresso (l'effetto «si blocca e riparte»). Ora il ritardo delle animazioni viene ricalcolato a ogni disegno, così riprendono dal punto in cui erano.
- Il tasto della cartella Drive del progetto è più grande: icona di 44 punti, titolo «Apri su Google Drive».

## Link di Drive come tasti (versione 59)

- Nelle note (del progetto e delle voci) e nei titoli, un indirizzo https://drive.google.com/ compare come tasto «Apri la cartella Drive» o «Apri in Google Drive» con l'icona di Drive. In modifica il tasto torna al link scritto, quindi il testo salvato non cambia.
- Nel menu del progetto, «Cartella Google Drive» mette un tasto sotto il titolo. Dalla versione 62 lo vedono anche le persone che condividono la cartella.

## Cartella Google Drive (versione 58)

- Nel menu di ogni voce, «Cartella Google Drive»: si incolla il link della cartella (solo indirizzi https://drive.google.com/) e accanto al titolo compare un tasto con l'icona di Drive che la apre. L'icona è quella dichiarata dal sito di Drive, ottenuta dal servizio di icone di Google; senza rete resta un'icona generica di cartella. Plancia non cambia i permessi della cartella: va condivisa da Drive.

## Tocchi più facili (versione 57)

- La spunta e la freccia delle fasi rispondono in un'area di 44 punti, anche se il disegno resta piccolo.

## Suoni e animazioni (versione 56)

- Spunta: si schiaccia al tocco e si riempie con un rimbalzo; suono di due note di feltro, basse e brevi.
- Fase chiusa: quando si spunta l'ultima sottofase, un punto risale fino alla fase madre, che si chiude con un colpo sordo.
- Traguardo raggiunto: un timbro «FATTO» cade sulla voce e suona un accordo corto; un progetto completato ha l'accordo lungo.
- Documento collegato: il tasto si posa sotto la voce con un fruscio di carta e una nota.
- Commento in arrivo da un'altra persona: il fumetto dei commenti salta e suona una nota discreta.
- Eliminazione: un tonfo ovattato che scende.
- Con «Riduci movimento» attivo nel sistema restano solo i suoni e i cambi di stato, senza movimento.

## Niente percentuali (versione 55)

- Tolte percentuali e barre di completamento dal Tabellone (ambiti e progetti) e dalla pagina del progetto, insieme a «N di M voci». Restano scadenze, traguardi e conto alla rovescia.

## Link nei titoli e fasi senza conteggio (versione 54)

- Un indirizzo web scritto nel titolo di una fase diventa un collegamento: toccandolo si apre in un'altra scheda; toccando il resto del titolo lo si modifica.
- Tolto il conteggio «completate/totali» accanto alle fasi con sottofasi; resta la freccia per aprirle e chiuderle.

## Documenti condivisi e nuovo suono (versione 53)

- **Documenti condivisi.** Nel menu di ogni voce c'è «Documenti condivisi». Si incolla il link di un file modificabile in più persone (Google Documenti, Fogli, Presentazioni, Moduli, Drive; Word, Excel e PowerPoint online; Notion, Overleaf, Canva, Figma, Miro, Padlet, Trello, Airtable, iCloud) e il file compare sotto la voce come un tasto con l'icona del servizio (quella che il sito stesso dichiara, ottenuta dal servizio di icone di Google a cui viene passato solo il nome del sito, non l'indirizzo del documento; senza rete resta un'icona generica del tipo di file). Toccandolo si apre in un'altra scheda. Il tasto «Incolla» legge il link dagli appunti.
- **Creare un file nuovo.** Gli stessi tasti aprono docs.new, sheets.new, slides.new e forms.new (Google) oppure word.new, excel.new e powerpoint.new (Microsoft 365). Il file nasce nell'account con cui si è entrati nel browser; poi se ne copia il link e lo si incolla in Plancia.
- **Chi può scriverci.** I documenti seguono la voce: se la voce è in una cartella condivisa, li vedono tutte le persone della cartella. Plancia però non cambia i permessi del file: va condiviso dal servizio stesso («Condividi» con le stesse persone, oppure «Chiunque abbia il link» con modifica). Il tasto «Copia le email di chi condivide» prepara l'elenco da incollare.
- **Suono di apertura.** Sostituiti i suoni brillanti con un colpo profondo, un'onda che sale mentre l'orologio corre e un accordo largo in re maggiore con riverbero, che sfuma dopo l'apertura. Il suono è originale, generato dall'app.

## Il nuovo logo (versione 52)

Il logo scelto è «Corsie e oggi»: tre corsie nei colori degli ambiti, di lunghezze diverse, attraversate dalla riga verticale di oggi con il punto sulla prima corsia. Sostituisce la scena con strada e palazzo ovunque: nell'app (intestazione, scelta dell'icona) e nelle immagini per la schermata Home (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `icon-maskable-512.png` e le varianti `icon-<colore>-192/512.png`). Le sei «scene» (Classica, Notte, Alba, Bosco, Chiara, Oro) restano come varianti di colore del logo, con gli stessi nomi, quindi la scelta già fatta da ciascuno resta valida. L'apertura con il tocco ora si chiude componendo il logo: le corsie prendono le lunghezze dell'icona e la riga di oggi le attraversa, poi compare il Tabellone. Sulla schermata Home dell'iPhone l'icona si aggiorna solo rimuovendo l'app e aggiungendola di nuovo.

## Apertura con il tocco e nuove pillole (versioni 50 e 51)

**Apertura.** Al primo avvio di ogni sessione compare uno schermo bianco (nero in tema scuro) con un puntino e la scritta «Toccami per aprire». Il tocco serve anche a sbloccare il suono, che i browser permettono solo dopo un gesto. Dopo il tocco: il puntino si allarga e schiarisce lo schermo, diventa un orologio che corre da sinistra a destra disegnando la linea del tempo (una nota per ogni tacca), a destra si alza la bandierina, la linea si apre in tre corsie nei colori dei tuoi primi tre ambiti, i progetti cadono sulle corsie, l'indicatore di oggi rimbalza, poi compare il Tabellone con l'accordo finale. Circa tre secondi. Un secondo tocco salta l'animazione; Esc la salta al computer. Con «Riduci movimento» attivo sul dispositivo l'animazione è sostituita da una dissolvenza con l'accordo. Senza suoni attivi resta solo l'animazione. Si spegne in Impostazioni, «Apertura con il tocco»: in quel caso l'app si apre direttamente sul Tabellone.

**Pillole.** Sedici nuove (68 in tutto): RN4CAST@IT sulle cure mancate (Bagnasco 2020) e sull'intenzione di lasciare (Sasso 2019), Griffiths 2019 sui giorni sotto organico, Berwick 2008 (Triple Aim), L. 833/1978 art. 1, il Sistema nazionale linee guida (L. 24/2017 art. 5, DM 27 febbraio 2018), Pittet 2000 (igiene delle mani a Ginevra, con infografica), Sax 2007 (i cinque momenti), Rogers 2004 (turni oltre le dodici ore), Leonard 2004 (comunicazione presa dall'aviazione), L. 219/2017 art. 1 c. 5, L. 3/2018, Cass. SU 30328/2002 (Franzese), due frasi da Notes on Nursing di Nightingale (1859), Benner 1984 (con infografica). Ogni voce è controllata sulla fonte primaria o, per gli studi, su PubMed.

Vanno caricati `index.html`, `sw.js`, `pillole.js` e `LEGGIMI.md`.

## Traguardi a bandierina (versione 49)

Vedi l'ultimo paragrafo del traguardo nella sezione della versione 48: bandierine al posto dei rombi nella Linea del tempo, voci segnate come traguardo incluse, e il giorno di oggi colorato in «2 sett.». Vanno caricati `index.html`, `sw.js` e `LEGGIMI.md`.

## Assegna a… e riepilogo in una riga (versione 48)

**Assegna a….** Nel menu di una voce condivisa (tenendo premuta la voce o dal pulsante con i tre puntini) c'è «Assegna a…». Si apre un foglio con le persone della cartella: ogni riga ha foto, nome e una spunta, e si possono accendere più persone. «Togli tutte le assegnazioni» le azzera. Nelle foto sovrapposte accanto alla voce la prima persona sta sopra, così le iniziali restano leggibili.

**Traguardo sulla linea del tempo.** Il riquadro del traguardo ha un orologio e una linea che va dal giorno in cui la voce è stata creata alla scadenza. Alla prima apertura del progetto l'orologio gira mentre la linea si disegna da sinistra a destra, poi si riempie fino a oggi e l'indicatore cade e rimbalza nel punto in cui sei; il rombo a destra è il traguardo. Le animazioni si ripetono solo alla prima apertura del progetto nella sessione e si disattivano se il telefono chiede di ridurre il movimento. Nella Linea del tempo del Tabellone i traguardi (la scadenza del progetto e le voci segnate come traguardo) sono una bandierina nel colore dell'ambito al posto del rombo; in vista «2 sett.» il giorno di oggi è colorato nella riga dei giorni invece della scritta «Oggi», che si sovrapponeva alle lettere. Corretto anche un difetto del numero dei giorni, che mostrava due trattini sopra le cifre.

**Riepilogo della settimana.** In cima al Tabellone diventa una striscia di una riga: «Settimana», voci completate e scadenze, le barrette dei giorni (al computer) e la X per chiuderlo. Toccando la striscia si apre il riepilogo completo; toccandola di nuovo si richiude. Vale su telefono e computer. Vanno caricati `index.html`, `sw.js` e `LEGGIMI.md`.

## Pillola intera nel riepilogo (versione 47)

Nel riepilogo del giorno la pillola non è più tagliata dopo tre righe: si legge tutta, con l'infografica quando c'è. Il riquadro scorre se il testo è lungo. Vanno caricati `index.html`, `sw.js` e `LEGGIMI.md`.

## Sicurezza, leggibilità e pillole (versione 46)

Contiene anche le correzioni della versione 45, mai pubblicata (sezione successiva). Vanno caricati `index.html`, `sw.js`, `modello.js`, `pillole.js` e `LEGGIMI.md`, e vanno pubblicate le regole di `regole-firestore.txt`.

**Regole Firebase.** Gli inviti (`inviti/{email}`): chi condivide può solo aggiungere un proprio ramo in fondo all'elenco o toglierne uno, non può più svuotare o riscrivere l'elenco di un'altra persona; il titolare dell'indirizzo resta libero. I commenti e le risposte (`attivita`): si modificano solo i propri. La foto del profilo (`profili`): accettata solo come immagine incorporata (JPEG, PNG o WebP), non come indirizzo esterno, che rivelerebbe a terzi chi la guarda.

**Controlli nell'app.** Le foto si mostrano solo se sono immagini incorporate; i link delle pillole scritte dall'amministratore solo se iniziano con https; le immagini delle pillole solo se incorporate.

**Leggibilità.** Testi secondari e terziari più contrastati (almeno 4,5:1 sul fondo chiaro), contorno blu visibile su pulsanti e collegamenti quando si naviga con la tastiera, selezione del testo e cursore nel colore dell'app. La pillola non ha più la barra colorata sul lato: il colore resta sull'icona. Nel riepilogo del giorno la data è sotto il saluto.

**Pillole.** 20 pillole nuove (52 in tutto), ognuna controllata sulla fonte primaria: studi su organici, turni e cure mancate (Aiken 2002, Needleman 2011, Ball 2014, Dall'Ora 2015), sicurezza (Pronovost 2006, Haynes 2009), economia e programmazione (Wennberg 1973, legge di Roemer, Quadruple Aim), L. 24/2017 artt. 13 e 16, Codice deontologico art. 35, D.Lgs. 19/2014, DM 70/2015, D.Lgs. 66/2003 artt. 13-14, L. 43/2006 art. 6, frasi di Tudor Hart, Peabody e Virchow. Cinque nuove infografiche.

## Correzioni (versione 45)

**Pillola del giorno.** Esce sempre una pillola della raccolta verificata (`pillole.js` più quelle scritte nella pagina Amministrazione). La voce di Wikipedia scelta dai titoli dei progetti finiva spesso fuori tema (per esempio «Tutor» portava a un anime) e resta solo come riserva se la raccolta fosse vuota.

**Assegnazione a più persone.** Nella Discussione di una voce condivisa, ogni foto sotto «Assegnata a» si accende o si spegne: la voce può essere assegnata a più persone insieme. Accanto alla voce compaiono le foto sovrapposte e i nomi («Tiziana L. e Flavio G.», «A te e Tiziana L.»). «Nessuno» toglie tutte le assegnazioni.

**Etichetta «Condivisa con».** Non elenca più te stesso tra le persone della cartella.

## Cartelle condivise vive, pillole e dettagli (versione 44)

Contiene anche le versioni 42 e 43 (sezioni successive). File nuovi da caricare: `pillole.js` e `qr.js`.

**Contorno nel Tabellone.** Un progetto condiviso per intero ha un bordo blu leggero con «Condivisa con …» e le foto; se è condivisa solo una fase, il bordo racchiude soltanto quella fase. Su telefono e computer.

**Commenti, risposte rapide, assegnazione.** Nelle cartelle condivise, l’icona a fumetto accanto a una voce (o «Commenta e rispondi» nel menu) apre la Discussione: la tua risposta (Letto, Ci sto lavorando, Ci sto pensando, Da discutere, Da rivedere, Approvato, Non ancora), a chi è assegnata la voce e i commenti. Le risposte compaiono sotto la voce con foto e nome; la persona assegnata compare tra le etichette. Commenti e risposte stanno su Firebase in `condivisi/{id}/attivita`: li vedono solo i membri della cartella, ognuno può cancellare solo i propri. Arrivano anche come capsula dall’alto e nel riepilogo «Mentre eri via».

**Chi è dentro adesso.** Mentre una cartella condivisa è aperta, l’app segna la tua presenza ogni minuto in `condivisi/{id}/presenza`. Gli altri vedono un anello verde sulla tua foto e «qui ora».

**Cronologia.** L’icona con l’orologio nella barra della cartella apre tutto ciò che è successo, giorno per giorno. Toccando una riga si apre la voce.

**Invito con un QR.** Accanto a ogni persona nella condivisione c’è «QR»: il codice contiene il link personale dell’invito, da inquadrare con la fotocamera.

**Traguardi.** Su una voce con data, «Traguardo con conto alla rovescia» nel menu. In cima al progetto compare il conto dei giorni con un anello che si svuota; nel Tabellone, accanto al progetto, «23 g». Ambra negli ultimi 3 giorni, blu il giorno stesso.

**Messa a fuoco.** Il progetto si apre dal punto toccato, mentre il Tabellone dietro si allontana e si sfoca; chiudendolo torna indietro verso lo stesso punto.

**Icone, cifre, notte, stagioni, suoni.** Gli ambiti mostrano la loro icona nel colore dell’ambito. Percentuali e numeri usano il carattere Geist e scorrono come un contachilometri. Dalle 22 alle 6 i colori si scaldano gradualmente (Impostazioni, «Modalità notte»). All’apertura, per pochi secondi, neve da dicembre a febbraio, petali in primavera, luce d’estate, foglie in autunno (Impostazioni, «Effetti di stagione»). I suoni sono stati rifatti in un’unica tonalità, ognuno con la sua vibrazione (Impostazioni, «Vibrazioni»); su iPhone la vibrazione usa l’interruttore di Safari e funziona solo con i colpi singoli o ripetuti.

**Il tuo anno.** Da dicembre in Impostazioni c’è «Il tuo 2026»; dal 20 dicembre compare anche nel riepilogo del mattino. Schede a scorrimento con voci completate, mese più intenso, ambito, progetto concluso più grande e persone con cui hai condiviso; l’ultima permette di salvare un’immagine riassuntiva.

**Pillole.** La pillola del giorno alterna la voce di Wikipedia legata ai tuoi progetti con una raccolta di pillole su normativa, diritto e management sanitario e frasi d’autore (`pillole.js`), ognuna verificata sulla fonte indicata, alcune con un’infografica. Nella pagina Amministrazione la sezione «Pillole» permette di scriverne di nuove, con immagine facoltativa e una data di uscita: le vedono tutti gli utenti, le scrive solo l’amministratore (raccolta `pillole` su Firebase).

**Regole Firebase.** Servono le nuove sezioni di `regole-firestore.txt`: funzione `membro`, `condivisi/{sid}/attivita`, `condivisi/{sid}/presenza`, `pillole`.

## Riepilogo del giorno e modifiche degli altri (versione 43)

Contiene anche tutto ciò che era nella versione 42 (sezione successiva).

**Riepilogo del giorno.** Alla prima apertura di ogni giornata, su telefono e computer, compare una scheda con il saluto («Buongiorno», «Buon pomeriggio», «Buonasera», con il nome scritto in Impostazioni), il conteggio di scadenze di oggi, voci in ritardo e novità nelle condivise, fino a quattro voci da fare oggi, le ultime modifiche degli altri nelle cartelle condivise e la pillola del giorno. Ogni riga apre il progetto. Si chiude con «Inizia la giornata». Se l'app resta aperta oltre la mezzanotte, compare quando torni a guardarla.

**Mentre eri via.** Se nelle cartelle condivise (le tue condivise con altri e quelle condivise con te) qualcuno ha aggiunto, completato o cambiato qualcosa dall'ultima volta che hai guardato, all'apertura compare la stessa scheda con il titolo «Mentre eri via», anche se il riepilogo del giorno l'hai già visto. La scheda aspetta qualche secondo che le condivise arrivino da Firebase.

**Capsula dall'alto.** Se una modifica arriva mentre l'app è aperta, scende dall'alto una capsula nera con la foto della persona, cosa ha fatto e in quale cartella («e altre 2» se sono più d'una). Toccandola si apre la voce. Su iPhone parte da sotto l'isola, sul computer in alto al centro.

## Foto in primo piano, ritaglio e apertura dall'isola (versione 42)

**Foto nella testata.** In Tabellone, Oggi e Calendario la tua foto profilo sta in alto a destra al posto delle iniziali: 46 punti sul telefono, 58 sul computer, dove prima il pulsante non c'era. Il pallino del collegamento resta nell'angolo. Toccandola si apre Impostazioni.

**Ritaglio.** Dopo aver scelto una foto si apre «Ritaglia»: trascini per spostarla, avvicini le dita, usi il cursore o la rotella del mouse per ingrandirla (fino a quattro volte). «Usa» salva un quadrato di 320 pixel; se il file supera il limite della regola Firebase la qualità scende da sola.

**Apertura dall'isola.** Sul telefono, alla prima apertura della sessione, una capsula nera grande quanto l'isola scende dall'alto, si allunga come una goccia, atterra al centro e diventa l'icona con un rimbalzo; poi seguono anello, riflesso e lettere. Una pagina web non può comandare la Dynamic Island, quindi l'effetto parte dal bordo superiore subito sotto. Sul computer l'apertura resta quella della versione 40.

## Profilo e novità (versione 41)

**Foto e nome.** In Impostazioni, la riga dell'account apre la scheda «Profilo»: tocca il cerchio per scegliere una foto (viene ritagliata al centro e ridotta, così resta leggera) e scrivi nome e cognome. Nelle cartelle condivise, al posto delle iniziali compaiono la foto e il nome abbreviato («Tiziana L.»). Chi non ha ancora una foto continua a vedersi con le iniziali.

**Novità a ogni aggiornamento.** Al primo accesso dopo un aggiornamento si apre una scheda che descrive cosa è cambiato. Si chiude con «Continua» e non ricompare fino alla versione successiva; la si ritrova in Impostazioni, «Novità». Non compare al primo avvio e a chi entra da un invito.

**Cartella condivisa più ordinata.** Disegno in Subframe («Cartella condivisa · C»). In alto: icona, «Cartella condivisa» e, a destra, da quanto è stata modificata; sotto, le persone con foto e nome, tu per primo. Ogni voce ha a destra una colonna fissa con la foto di chi l'ha toccata per ultimo. Toccandola si apre la storia: una riga per evento, con foto, testo e ora allineata a destra.

**Da fare una volta in Firebase.** Le foto e i nomi stanno nella raccolta `profili`. Va pubblicata la nuova regola presente in `regole-firestore.txt` (sezione `profili`): senza, la scheda «Profilo» segnala l'errore di salvataggio e si continuano a vedere le iniziali.

## Collaborazione e apertura (versione 40)

**Cartelle condivise.** Disegno in Subframe («Cartella condivisa · proposta B»). In cima alla cartella o alla fase condivisa c'è una barra con «Cartella condivisa», l'ultima modifica («Ultima modifica di Tiziana Lala, 1 h fa») e i cerchi con le iniziali di chi partecipa. A destra di ogni voce compaiono l'iniziale di chi l'ha toccata per ultimo e da quanto tempo; toccandola si apre il dettaglio: chi l'ha aggiunta e quando, chi ha cambiato cosa. Le voci aggiunte da altri nelle ultime 24 ore hanno l'etichetta «Nuova». Quando un'altra persona modifica una voce mentre la stai guardando, la riga si illumina un istante. Tutto questo compare solo nelle condivise.

**Apertura dell'app.** L'icona entra ruotando e si assesta con un rimbalzo, mentre un anello blu le gira attorno e un riflesso la attraversa; le lettere del nome salgono una dopo l'altra; tre linee nei colori degli ambiti si allungano come nella linea del tempo; alla fine tutto si ingrandisce e si dissolve, e il Tabellone entra con le sue animazioni. Con «Riduci movimento» attivo resta un'apertura ferma.
