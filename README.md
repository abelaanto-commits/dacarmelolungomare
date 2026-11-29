# Da Carmelo – due sedi, un unico sito

Anteprima GitHub Pages, noindex. Il sito ufficiale dacarmeloortigia.it non è stato modificato.

## Struttura
- index.html: selettore sedi; i vecchi frammenti #hero, #galleria, #menu, #prenota, #contatti portano al corrispondente contenuto Crocifisso.
- crocifisso.html: pagina originale recuperata dal repository dacarmeloortigia (commit/blob 827918a6356fcbedab7a096ab4b45d0ac4729cb2), con media estratti, navigazione interna, mappa eager e prenotazione telefonica in anteprima.
- lungomare.html: pagina Lungomare, mappa eager, prenotazione telefonica in anteprima.
- menu-catalog.js: unica base dati, override per sede, categorie aggiuntive per bevande e coperto separato. Prezzi del Lungomare non approvati, nessun prezzo inventato. Il menu statico Crocifisso è un fallback SEO e va rigenerato al rilascio dopo eventuali modifiche del catalogo. Il Crocifisso mantiene gli ingredienti originali; la correzione patatine/panelle riguarda il Lungomare come da messaggio.

## Prima del passaggio al dominio ufficiale
1. Backup del repository ufficiale e della configurazione hosting. Confermare URL correnti, sitemap e redirect; testare i vecchi link con frammento. Non cambiare DNS/CNAME senza approvazione.
2. Sostituire foto Lungomare, confermare orari, prezzi pizza, bevande, coperto e informazioni allergeni. Verificare anche la classificazione dei fritti al Crocifisso prima di modificarla.
3. Il modulo originale del Crocifisso è presente ma disattivato in questa anteprima per evitare invii reali. Il ponte Apps Script attuale usa un valore di autenticazione esposto nel client e fetch no-cors: prima del rilascio spostare l'autenticazione lato server, ruotare il valore e verificare una risposta esplicita di ricezione. Non modificare la produzione senza autorizzazione. Implementare identificativi distinti di sede e disponibilità separate; la funzione di passaggio all'altra sede non implica disponibilità reale. Testare con dati autorizzati in ambiente separato. Pubblicare informativa privacy.
4. Solo dopo approvazione: pubblicare sul dominio esistente, togliere noindex, canonical e sitemap per homepage e pagine sedi, aggiornare Search Console. Preservare contenuto indicizzato e monitorare traffico.
5. Google Business: due schede per le due sedi reali, link a pagine rispettive. Instagram unico: profilo esistente. Gestione delle schede esterna al sito.

Il sito Crocifisso originale è in italiano; l'inglese è disponibile nell'anteprima della homepage e del Lungomare. Nessuna prenotazione reale è stata inviata.
