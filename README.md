# Photonics Notes

Sito statico indipendente di appunti tecnici su laser industriali: concetti, sorgenti in fibra, fisica del fascio, ottiche gaussiane, sicurezza e normativa, materiali e gas di processo, calcolatori.

Repository pubblico GitHub: `nico-ipgphotonics/photonicsnotes`.

Nessun riferimento personale nei contenuti e nessuna affiliazione ad aziende del settore. Contenuti originali, da revisionare prima della pubblicazione pubblica definitiva.

## Struttura

- `index.html` — home e glossario essenziale
- `01-concetti.html` — concetti del laser, storia, CO₂ e fibra
- `02-fibra.html` — tipologie di sorgenti in fibra e applicazioni
- `03-fisica-del-fascio.html` — teoria: grandezze, formule e unità di misura (BPP, M², NA, fluenza, irradianza, conversioni)
- `04-ottiche-gaussiane.html` — waist, Rayleigh, divergenza, focalizzazione
- `05-sicurezza-normativa.html` — classi laser, DPI, norme e Regolamento Macchine
- `06-materiali-gas.html` — metalli, assorbimento e gas di processo
- `08-calcolatori.html` — indice dei calcolatori, uno strumento per pagina:
  - `08.1-calc-bpp-m2.html` — BPP ↔ M²
  - `08.2-calc-spot-rayleigh.html` — spot focale, Rayleigh, profondità di fuoco
  - `08.3-calc-spot-bpp-na.html` — spot da BPP/focale, core di fibra o NA
  - `08.4-calc-impulso-fluenza.html` — energia impulso, potenza di picco, fluenza
  - `08.5-calc-irradianza.html` — irradianza media/di picco, gaussiano e top-hat
  - `08.6-calc-dual-use.html` — verifica orientativa dual use voce 6A005 (Reg. delegato UE 2026/2288, in vigore dal 20/11/2026); non è consulenza legale
- `assets/style.css`, `assets/app.js` — stile, ricerca interna e calcolatori
- `.nojekyll` — dice a GitHub Pages di servire i file così come sono, senza elaborazione Jekyll

HTML/CSS/JS vanilla: nessuna build, nessuna dipendenza esterna obbligatoria, nessun workflow GitHub Actions necessario.

## Pubblicazione su GitHub Pages

Il sito si pubblica direttamente dal branch, senza Actions:

1. Carica in root del repository `nico-ipgphotonics/photonicsnotes` tutti i file di questa cartella (pagine HTML, `assets/`, `.nojekyll`, questo README).
2. Fai commit/push sul branch `main`.
3. Su GitHub vai in **Settings → Pages**.
4. In **Build and deployment → Source** scegli **Deploy from a branch**.
5. Seleziona branch **`main`** e cartella **`/ (root)`**, poi salva.
6. Dopo qualche minuto il sito sarà online a:
   `https://nico-ipgphotonics.github.io/photonicsnotes/`

Ogni push su `main` aggiorna automaticamente il sito pubblicato.

Per anteprima locale basta aprire `index.html` nel browser, oppure:

```bash
python3 -m http.server 8000
# poi apri http://localhost:8000
```

## Dominio personalizzato

Esempio con `photonicsnotes.com` principale e `photonicsnotes.it` in redirect (disponibilità e prezzo da confermare al registrar):

1. Registra i domini presso un registrar.
2. Nel DNS del registrar crea i record per GitHub Pages:
   - dominio radice `photonicsnotes.com`: quattro record **A** verso `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (ed eventuali **AAAA** verso `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`);
   - `www.photonicsnotes.com`: record **CNAME** verso `nico-ipgphotonics.github.io`.
3. Su GitHub vai in **Settings → Pages → Custom domain**, inserisci `photonicsnotes.com` e salva. GitHub crea/aggiorna il file `CNAME` nel repository.
4. Attendi la verifica DNS, poi attiva **Enforce HTTPS** quando il certificato è pronto.
5. Imposta `photonicsnotes.it` come redirect verso il `.com` dal pannello del registrar/DNS.
6. Consigliato: verifica il dominio in **Settings → Pages → Verified domains** dell'account/organizzazione, con il record TXT fornito da GitHub, per proteggere il dominio da takeover.

Verifica sempre valori DNS e procedura nella documentazione GitHub vigente:
<https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site>

## Struttura

- `01-concetti.html` — Concetti del laser
- `02-fibra.html` — Sorgenti in fibra, incluse fibre drogate
- `03-fisica-del-fascio.html` — Fisica del fascio
- `04-ottiche-gaussiane.html` — Ottiche gaussiane
- `05-sicurezza-normativa.html` — Sicurezza e normativa
- `06-materiali-gas.html` — Materiali, metallurgia e gas
- `07-tavola-periodica.html` — Tavola periodica
- `08-calcolatori.html` e `08.1`–`08.6` — Calcolatori, inclusa irradianza `08.5`

## Note

- Contenuti tecnici da revisionare e ampliare nel tempo.
- Norme citate da verificare nelle edizioni vigenti; il sito non è consulenza legale o di conformità.
- Non pubblicare informazioni interne aziendali, dati cliente o contenuti coperti da copyright.
- Deploy GitHub Pages standard: branch `main`, cartella root.
