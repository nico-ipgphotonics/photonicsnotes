# Photonics Notes

Riferimento tecnico indipendente sui laser industriali, in italiano: fondamenti, sorgenti, fisica del fascio, ottica, processi, materiali, gas, sicurezza, normativa, calcolatori e glossario.

Repository: `nico-ipgphotonics/photonicsnotes`. Ramo di prova per questa revisione: `prove/enciclopedia`; il sito pubblico resta pubblicato da `main` finché il ramo non viene unito.

## Impostazione editoriale

- Grafica pulita di tipo industriale, identità originale Photonics Notes.
- Contenuti enciclopedici con definizioni, indice di pagina, collegamenti incrociati, “Vedi anche”, riferimenti e data di aggiornamento.
- Taglio proprio: processo industriale, materiali, gas, sicurezza e strumenti pratici.
- Fonti esterne citate nelle pagine; testi e immagini di terzi non vengono copiati. RP Photonics è usato come riferimento concettuale e bibliografico, IPG Photonics solo come riferimento grafico generale, senza affiliazione.
- Nessun riferimento personale e nessuna informazione interna aziendale.

## Struttura

- `index.html` — home
- `01-concetti.html` — concetti del laser
- `02-fibra.html` — sorgenti e tecnologie, fibre drogate
- `03-fisica-del-fascio.html` — grandezze, formule e unità
- `04-ottiche-gaussiane.html` — ottiche gaussiane
- `05-sicurezza-normativa.html` — sicurezza, norme e dual use
- `06-materiali-gas.html` — metallurgia, materiali e gas
- `07-tavola-periodica.html` — tavola periodica
- `08-calcolatori.html`, `08.1`–`08.6` — calcolatori e verifica dual use orientativa
- `09-processi.html`, `09.1`–`09.5` — taglio, saldatura, marcatura, pulizia, cladding
- `10-glossario.html` — glossario A–Z, simboli, unità e indice argomenti
- `assets/style.css` — stile responsive, accessibilità e stampa
- `assets/search-index.js` — indice statico full-text generato dai contenuti
- `assets/app.js` — menu, ricerca con sinonimi IT/EN, calcolatori, tavola periodica
- `favicon.svg`, `sitemap.xml`, `robots.txt`, `.nojekyll`

Navigazione in cinque categorie: Fondamenti; Fascio e ottica; Processi e materiali; Sicurezza e normativa; Strumenti.

## Anteprima e pubblicazione

Anteprima locale:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

Pubblicazione standard GitHub Pages da branch `main`, cartella root, senza workflow. Le modifiche sul ramo `prove/enciclopedia` non aggiornano il sito pubblico finché non vengono unite in `main`.

## Limiti e cautele

- Contenuti informativi da revisionare prima di uso operativo.
- Norme e soglie dual use da verificare nei testi vigenti; nessuna consulenza legale o di conformità.
- Parametri di processo da qualificare su materiale, macchina e giunto reali.
- Dominio personalizzato non ancora configurato; URL canonici e sitemap usano l’indirizzo GitHub Pages attuale.
