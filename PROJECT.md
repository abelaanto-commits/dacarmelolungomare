# Da Carmelo Ortigia — PROJECT.md

Aggiornato: 11 dicembre 2026.

## Obiettivo
Un unico sito per il brand Da Carmelo, con due sedi distinte a Ortigia: Al Crocifisso e Al Lungomare. Preservare l'identità e i contenuti del Crocifisso e valorizzare il Lungomare come pizzeria con un'identità visiva coerente ma riconoscibile.

## Repository e ambienti
- Repository: https://github.com/abelaanto-commits/dacarmelolungomare
- Branch di lavoro: main
- Anteprima: https://abelaanto-commits.github.io/dacarmelolungomare/
- Dominio di destinazione: dacarmeloortigia.it.
- Non intervenire su Aruba, DNS o sito di produzione fino alla verifica e all'approvazione della migrazione.
- Le pagine di anteprima hanno attualmente la direttiva noindex: rivalutarla prima della pubblicazione definitiva.

## Requisiti funzionali e grafici
- Homepage unica con due fotografie e scelta della sede; effetto hover desktop e interazione equivalente fruibile su touch.
- Due pagine dedicate, navigazione tra sedi e continuità del brand.
- Conservare logo, identità, materiali e contenuti già disponibili per Al Crocifisso.
- Lungomare: stile elegante, essenziale, hero con denominazione discreta; niente slogan, data di apertura, CTA superflue nella hero o riferimenti a demo. Header compatto, sezioni ravvicinate, prenotazioni integrate nell'impaginazione.
- Catalogo menù comune, modificabile per singola sede (prezzi, disponibilità e contenuti), senza duplicazioni inutili.
- Italiano e inglese; completare la copertura di entrambe le sedi.
- Contatti, orari e mappe per sede; mappe visibili senza richiedere un clic per caricarle, nel rispetto dei requisiti privacy applicabili.
- Prenotazioni chiaramente associate alla sede corretta. Non attivare sistemi di prenotazione non ancora verificati.
- Layout responsive; ottimizzazione mobile, immagini e video, accessibilità e navigazione.
- Nessun riferimento a demo nell'interfaccia pubblica.

## Informazioni pubbliche delle sedi
- Al Crocifisso: telefono +39 0931 138 5898; preservare i dati e i materiali esistenti, verificandoli prima del rilascio.
- Al Lungomare: Via Lungomare Alfeo 13, Siracusa; telefono +39 0931 138 0163; solo pizzeria. Apertura prevista il 4 dicembre 2026, da riconfermare prima della pubblicazione.
- Instagram comune al brand; confermare il collegamento finale.

## Struttura verificata del codice
- `index.html`: homepage con scelta fra le due sedi.
- `crocifisso.html`: pagina Al Crocifisso; contenuti, stili e logica in parte incorporati nel documento; media dedicati.
- `lungomare.html`: pagina Al Lungomare.
- `menu-catalog.js`: catalogo condiviso con differenziazione per sede.
- `config.js`: configurazione del sito.
- `app.js`: logica interattiva del Lungomare, inclusa gestione lingua e prenotazioni.
- `style.css`, `venues.css`: stili del Lungomare e componenti relativi alle sedi.
- `logo.png`, `crocifisso-media-*`, `gallery-*`: materiali grafici e multimediali; controllare i riferimenti e sostituire i contenuti temporanei con quelli definitivi.

## Stato al 30/11/2026
Nel branch main sono presenti le tre pagine, i collegamenti tra sedi, il catalogo comune, i riferimenti alle mappe e i recapiti telefonici. Questa verifica riguarda il codice sorgente, non un collaudo visivo o funzionale completo.
La modalità di prenotazione attuale resta telefonica finché l'eventuale integrazione online non è pronta; i moduli sono visibili ma disabilitati durante questa fase.
Foto, prezzi e disponibilità del Lungomare non vanno considerati definitivi senza conferma.

## Prossime attività
- [ ] Verificare visivamente homepage e pagine sedi su desktop e smartphone; controllare hover, touch, navigazione, leggibilità e coerenza grafica.
- [ ] Testare caricamento di immagini, video e mappe di entrambe le sedi.
- [ ] Inserire foto e video definitivi del Lungomare quando disponibili.
- [ ] Confermare menù, prezzi, disponibilità, orari e contatti per ciascuna sede.
- [ ] Completare e verificare la versione inglese, soprattutto Al Crocifisso.
- [ ] Verificare flusso di prenotazione per sede, privacy e gestione dati prima di attivare la prenotazione online.
- [ ] Verificare profili Google Business, SEO, URL precedenti, redirect e metadati.
- [ ] Collaudare e ottenere approvazione prima di migrare il dominio o modificare Aruba.

## Metodo di lavoro
1. Leggere questo documento e il codice aggiornato sul repository prima di ogni intervento.
2. Modificare solo i file e le parti pertinenti, senza riscrivere il sito intero inutilmente.
3. Preservare le funzionalità esistenti e verificare le dipendenze tra le due sedi.
4. Registrare le modifiche con commit descrittivi; aggiornare PROJECT.md per decisioni, requisiti e cambiamenti significativi.
5. Distinguere le modifiche implementate da quelle realmente collaudate. Non dichiarare verifiche mai eseguite.
6. Non inserire credenziali, chiavi, dati personali, comunicazioni private o informazioni riservate in questo repository pubblico.
7. Nelle nuove chat usare il repository come fonte del codice, senza incollare interi file se non necessario.

## Registro
- 29/11/2026: impostazione del sito unico con homepage e pagine dedicate, recupero dei contenuti Crocifisso e catalogo condiviso.
- 30/11/2026: aggiunto PROJECT.md; verificata la presenza dei principali file su main. Nessun cambiamento grafico o funzionale del sito in questo commit.

- 30/11/2026: restyling editoriale della homepage (foto protagoniste, meno testo visibile, hover più discreto) e di Al Lungomare (video, tipografia, galleria, menù, prenotazioni e contatti). Stili isolati per pagina; nessuna nuova sezione, nessuna modifica a Crocifisso, catalogo, script, configurazione o dominio. Verifica del codice eseguita; collaudo visivo e funzionale su dispositivi ancora da fare.

- 30/11/2026: seconda revisione editoriale. Landing a tutta larghezza con due fotografie originali contigue, separazione di 1 px, titoli centrati, navigazione bilingue e hover moderato; eliminati gli elementi ripetitivi già nascosti. Lungomare: navigazione desktop a singola riga, hero video con tinta uniforme e poster precaricato, galleria asimmetrica 12 colonne (layout alternato su mobile), menù tipografico, prenotazioni e collegamento all'altra sede integrati con divisori sottili, mappa e footer coordinati. Nessun nuovo contenuto o asset; Crocifisso, script, configurazione, menù e dominio invariati. Controllo GitHub del diff e dei riferimenti esistenti eseguito. Non è stato possibile aprire l'anteprima pubblica dall'ambiente di verifica (rete non disponibile; servizio browser esterno senza credito); pubblicazione GitHub Pages e collaudo visivo/operativo a 1440/768/390 px restano da verificare. Non attribuire a questa revisione una verifica su dispositivi effettivi.

- 30/11/2026: aggiornato il footer del Lungomare con «Al Lungomare e Al Crocifisso» e il testo di rinvio alla seconda sede con «Verifica la disponibilità nella nostra seconda sede.» (anche in inglese). Crocifisso invariato.

- 01/12/2026: uniformata la sezione «Non trovi posto?» nelle due sedi tramite second-location.css condiviso, con testo identico e collegamenti reciproci alla prenotazione. Ripristinata la visibilità di entrambi i moduli, mantenendo campi e invio disabilitati quando il servizio online non è configurato; mantenuti avviso e recapito telefonico specifico per sede. Nessuna richiesta inviata, nessuna modifica al gestionale. Verifica statica dei sorgenti; pubblicazione e collaudo browser da confermare.

- 01/12/2026: reso il modulo Lungomare indipendente dalle animazioni di apparizione, esplicitato il layout del form e incrementata la versione dello script. Campi e invio restano disabilitati finché il gestionale non è configurato. Anteprima pubblica non accessibile dal verificatore; collaudo visivo da confermare.

- 01/12/2026: predisposto nel config.js del Lungomare lo stesso endpoint pubblico Google Apps Script già presente nei siti Sorelle a Mare e Il Messinese e nel gestionale Savanto. Nessuna chiave amministrativa nel frontend. L'invio resta disattivato: verificare che la versione RILASCIO con action create_lungomare_public sia effettivamente in produzione, completare l'informativa privacy, poi abilitare LUNGOMARE_PUBLIC_ENABLED nelle proprietà dello script e il flag enabled nel frontend. Effettuare una prenotazione di prova autorizzata e controllarne la sede, lo stato, l'assenza di duplicati e la ricezione in Savanto. Nessuna modifica ad Apps Script, Google Sheet, altri siti o altri flussi effettuata in questo passaggio.

- 01/12/2026: verifica dell’integrazione Savanto per Al Lungomare. Su GitHub Pages il modulo è visibile e l’invio è disabilitato, con prenotazione telefonica disponibile. Il deployment Google collegato al sito esegue la versione 14, che non contiene `create_lungomare_public`. Per l'attivazione occorre una revisione compatibile con il gestionale e con le integrazioni già operative.
  - Verifiche simulate con dati fittizi: il modulo usa la richiesta prevista e riutilizza lo stesso ID in caso di nuovo invio con dati invariati. La funzione pubblica della versione 18, eseguita isolatamente con foglio simulato, valida i dati, imposta la sede Al Lungomare e registra una sola riga per ID. Lo stato previsto è «Nuova», con conferma manuale del locale. Gli orari sono opzioni per la richiesta e non esprimono disponibilità in tempo reale. Savanto conserva il nome della sede, ma occorre correggere la lettura del valore «11+».
  - Il file RILASCIO è stato esaminato separatamente dalla versione 18. In un ambiente simulato, con credenziali fittizie, l’azione pubblica ha rispettato il flag e prodotto una sola riga e una sola notifica simulata per ID; i percorsi esistenti di creazione e lettura hanno funzionato con i dati di prova. Restano da verificare la compatibilità della sincronizzazione con il deployment effettivo, l’instradamento email per la sede, l’informativa privacy e il collaudo con un record marcatamente di prova. Prima di intervenire sul servizio Google, conservare una copia privata del codice, della configurazione e del riferimento alla versione pubblicata. L'invio online resta disabilitato. Nessuna prenotazione o notifica è stata inviata in questa verifica.

- 01/12/2026: inserita nel modulo di Al Lungomare l’informativa per le prenotazioni in italiano e inglese, con titolare e recapito confermati. È accessibile anche con l’invio online disabilitato. La conservazione è descritta per finalità, senza indicare un numero di giorni. Prima dell’attivazione va verificata l’applicazione del criterio in Savanto e nelle caselle email. Nessuna modifica al collegamento Google o agli altri flussi.

- 01/12/2026: superato il collaudo dal modulo in anteprima locale al deployment Google di prova con dati fittizi e invio email escluso. Il primo invio e il reinvio con lo stesso identificativo sono stati accettati. Nel foglio isolato c’era una sola riga, inizialmente «Nuova», con sede «Da Carmelo al Lungomare» e valore «11+». Dopo il collaudo la riga è stata marcata «Annullata». Importando la riga in una copia locale di Savanto si riproduce il problema nel conteggio «11+»; la correzione locale lo visualizza correttamente. I test simulati sul RILASCIO confermano il flag e una sola notifica simulata per identificativo. Restano da verificare la configurazione effettiva di produzione, le email reali, il criterio di conservazione e la correzione sul gestionale pubblicato. L’invio online resta disabilitato.

- 03/12/2026: pubblicato l’aggiornamento di Savanto e del deployment Apps Script per separare l’accesso amministrativo dai moduli pubblici. Sincronizzazione verificata. Una richiesta fittizia del Lungomare, da 11+, è arrivata una sola volta nella sede corretta con stato «Nuova»; l’annullamento e l’archiviazione sono stati verificati nel foglio. Attivato il modulo online del Lungomare con conferma manuale del locale. Al Crocifisso il flusso di questa versione resta telefonico. Nessuna modifica ad Aruba o DNS.

- 03/12/2026: attivato il modulo online del Crocifisso con l’informativa approvata. Il nuovo percorso assegna la sede sul server e non usa la chiave amministrativa. Il test nominativo fittizio è arrivato una sola volta nel gestionale ed è stato annullato e archiviato. Il sito storico dacarmeloortigia.it, il suo modulo e il percorso del Lungomare restano invariati.

- 11/12/2026: integrato il menù definitivo di Al Lungomare in italiano e inglese. Cinque categorie navigabili, 35 piatti, prezzi, contorno dei panozzi e legenda degli allergeni. Supplementi e coperto esclusi per indicazione del locale. Il catalogo del Lungomare usa categorie proprie all’interno del catalogo del sito.

- 11/12/2026: aggiornata la Galleria del Lungomare con due fotografie originali della terrazza e della tavola sul mare. Conservate le due immagini illustrative delle pizze e quella dell’impasto, con una nota bilingue in galleria.

- 11/12/2026: rimossa temporaneamente la Galleria del Lungomare con i relativi collegamenti e le immagini dedicate. La foto di copertina usata nella scelta delle sedi resta disponibile. Le cinque immagini della galleria precedente sono recuperabili dalla revisione `4f071b2`.

- 11/12/2026: sostituita la copertina del riquadro Al Lungomare nella scelta delle sedi con la foto originale della terrazza, adattandone l’inquadratura ai riquadri del sito.
