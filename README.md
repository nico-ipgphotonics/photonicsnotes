# Photonics Notes

Sito statico indipendente di appunti tecnici su laser industriali: concetti, sorgenti in fibra, materiali e gas di processo, calcoli, ottiche gaussiane, sicurezza e normativa.

Repository pubblico GitHub: `nico-ipgphotonics/photonicsnotes`.

Nessun riferimento personale nei contenuti e nessuna affiliazione ad aziende del settore. Contenuti originali, da revisionare prima della pubblicazione pubblica definitiva.

## Struttura

- `index.html` — home e glossario essenziale
- `concetti.html` — concetti del laser, storia, CO₂ e fibra
- `fibra.html` — tipologie di sorgenti in fibra e applicazioni
- `materiali-gas.html` — metalli, assorbimento e gas di processo
- `calcoli.html` — teoria: BPP, M², NA, fluenza, irradianza, conversioni
- `calcolatori.html` — indice dei calcolatori, uno strumento per pagina:
  - `calc-bpp-m2.html` — BPP ↔ M²
  - `calc-spot-rayleigh.html` — spot focale, Rayleigh, profondità di fuoco
  - `calc-spot-bpp-na.html` — spot da BPP/focale, core di fibra o NA
  - `calc-impulso.html` — energia impulso, potenza di picco, fluenza
  - `calc-irradianza.html` — irradianza media/di picco, gaussiano e top-hat
  - `calc-dual-use.html` — verifica orientativa dual use voce 6A005 (Reg. delegato UE 2026/2288, in vigore dal 20/11/2026); non è consulenza legale
- `ottiche-gaussiane.html` — waist, Rayleigh, divergenza, focalizzazione
- `sicurezza-normativa.html` — classi laser, DPI, norme e Regolamento Macchine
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

## Note

- Contenuti tecnici da revisionare e ampliare nel tempo.
- Norme citate da verificare nelle edizioni vigenti; il sito non è consulenza legale o di conformità.
- Non pubblicare informazioni interne aziendali, dati cliente o contenuti coperti da copyright.
