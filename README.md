# Photonics Notes

Sito statico indipendente di note tecniche su laser industriali: concetti, sorgenti in fibra, fisica del fascio, ottiche gaussiane, sicurezza e normativa, materiali e gas di processo, calcolatori.

Repository pubblico GitHub: `nico-ipgphotonics/photonicsnotes`.

Nessun riferimento personale nei contenuti e nessuna affiliazione ad aziende del settore. Contenuti originali, da sottoporre a revisione prima della pubblicazione definitiva.

## Struttura

- `index.html` — home e glossario essenziale
- `01-concetti.html` — concetti del laser, storia, CO₂ e fibra
- `02-fibra.html` — tecnologie delle sorgenti: CW, QCW, MOPA, Q-switched, ultrafast, verde/UV, diodi diretti e fibre drogate
- `03-fisica-del-fascio.html` — teoria: grandezze, formule e unità di misura (BPP, M², NA, fluenza, irradianza, conversioni)
- `04-ottiche-gaussiane.html` — waist, Rayleigh, divergenza, focalizzazione
- `05-sicurezza-normativa.html` — classi laser, DPI, norme, Regolamento Macchine e dual use 6A005 con collegamenti EUR-Lex ufficiali
- `06-materiali-gas.html` — metalli, assorbimento e gas di processo
- `07-tavola-periodica.html` — tavola periodica degli elementi
- `favicon.svg` — icona del sito con fascio e punto focale
- `08-calcolatori.html` — indice dei calcolatori, uno strumento per pagina:
  - `08.1-calc-bpp-m2.html` — BPP ↔ M²
  - `08.2-calc-spot-rayleigh.html` — spot focale, Rayleigh, profondità di fuoco
  - `08.3-calc-spot-bpp-na.html` — spot da BPP/focale, core di fibra o NA
  - `08.4-calc-impulso-fluenza.html` — energia impulso, potenza di picco, fluenza
  - `08.5-calc-irradianza.html` — irradianza media/di picco, gaussiano e top-hat
  - `08.6-calc-dual-use.html` — verifica orientativa dual use voce 6A005 (Reg. delegato UE 2026/2288, in vigore dal 20/11/2026); non è consulenza legale
- `assets/style.css`, `assets/app.js` — stile, ricerca interna e calcolatori
- `.nojekyll` — indica a GitHub Pages di pubblicare i file senza elaborazione Jekyll

HTML/CSS/JS vanilla: nessuna build, nessuna dipendenza esterna obbligatoria, nessun workflow GitHub Actions necessario.

Navigazione principale raggruppata in cinque categorie: Fondamenti, Fascio e ottica, Materiali, Sicurezza e normativa, Strumenti.

## Pubblicazione su GitHub Pages

Pubblicazione diretta dal branch, senza GitHub Actions:

1. Caricare nella root del repository `nico-ipgphotonics/photonicsnotes` tutti i file di questa cartella (pagine HTML, `assets/`, `.nojekyll`, questo README).
2. Eseguire commit e push sul branch `main`.
3. In GitHub, accedere a **Settings → Pages**.
4. In **Build and deployment → Source** selezionare **Deploy from a branch**.
5. Seleziona branch **`main`** e cartella **`/ (root)`**, quindi salvare.
6. Al termine della pubblicazione, il sito è disponibile all’indirizzo:
   `https://nico-ipgphotonics.github.io/photonicsnotes/`

Ogni push su `main` aggiorna automaticamente il sito pubblicato.

Per l’anteprima locale è possibile aprire `index.html` nel browser, oppure eseguire:

```bash
python3 -m http.server 8000
# quindi aprire http://localhost:8000
```

## Dominio personalizzato

Configurazione di esempio: `photonicsnotes.com` come dominio principale e `photonicsnotes.it` in redirect (disponibilità e prezzo da confermare al registrar):

1. Registrare i domini presso un registrar.
2. Nel DNS del registrar creare i record per GitHub Pages:
   - dominio radice `photonicsnotes.com`: quattro record **A** verso `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (ed eventuali **AAAA** verso `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`);
   - `www.photonicsnotes.com`: record **CNAME** verso `nico-ipgphotonics.github.io`.
3. In GitHub, accedere a **Settings → Pages → Custom domain**, inserire `photonicsnotes.com` e salvare. GitHub crea/aggiorna il file `CNAME` nel repository.
4. Attendere la verifica DNS, quindi attivare **Enforce HTTPS** quando il certificato è disponibile.
5. Impostare `photonicsnotes.it` come redirect verso il `.com` dal pannello del registrar o del DNS.
6. È inoltre consigliata la verifica del dominio in **Settings → Pages → Verified domains** dell'account/organizzazione, con il record TXT fornito da GitHub, per proteggere il dominio da acquisizioni non autorizzate (takeover).

Valori DNS e procedura devono essere verificati nella documentazione GitHub vigente:
<https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site>

## Struttura

- `01-concetti.html` — Concetti del laser
- `02-fibra.html` — Sorgenti laser e tecnologie
- `03-fisica-del-fascio.html` — Fisica del fascio
- `04-ottiche-gaussiane.html` — Ottiche gaussiane
- `05-sicurezza-normativa.html` — Sicurezza e normativa
- `06-materiali-gas.html` — Materiali, metallurgia e gas
- `07-tavola-periodica.html` — Tavola periodica
- `08-calcolatori.html` e `08.1`–`08.6` — Calcolatori, inclusa irradianza `08.5`

## Note

- Contenuti tecnici da sottoporre a revisione e ampliamento nel tempo.
- Norme citate da verificare nelle edizioni vigenti; il sito non costituisce consulenza legale o di conformità.
- Non pubblicare informazioni interne aziendali, dati cliente o contenuti coperti da copyright.
- Deploy GitHub Pages standard: branch `main`, cartella root.
