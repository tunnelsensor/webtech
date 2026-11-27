# Web Technology — samenvatting en feedback labo 2–6

Deze gids vat de leerstof uit de syllabus **tot en met hoofdstuk 6** samen en koppelt de CSS-keuzes aan je huidige oplossingen van labo 2 tot en met 6. Het is een studiegids voor de onderwerpen in deze cursus, geen volledige lijst van alle bestaande CSS-eigenschappen.

## 1. De grote lijn van de cursus

| Hoofdstuk | Onderwerp | Wat je moet kunnen |
|---|---|---|
| 1 | Het web als systeem | Begrijpen hoe browser, server, URL en HTTP samenwerken; HTML als betekenisvolle documentboom schrijven. |
| 2 | CSS en de cascade | Regels koppelen, selecteren en verklaren waarom één stijl wint. |
| 3 | Alles is een box | Breedte, hoogte, padding, border en margin correct gebruiken. |
| 4 | Layout met Flexbox en Grid | De juiste layoutmethode kiezen en elementen uitlijnen. |
| 5 | Verdieping en plaatsing | Grid-areas, flex-eigenschappen, positionering, stapeling en afbeeldingen beheersen. |
| 6 | Responsive design | Mobile-first werken, media queries doelgericht inzetten en testen op onbekende schermen. |

De volgorde is belangrijk: maak eerst een betekenisvolle HTML-structuur, style daarna de onderdelen, bouw vervolgens de layout en maak die pas daarna responsive.

## 2. HTML, het web en DevTools

### Het web in het kort

- De **browser** is de client: die vraagt een URL op.
- De **server** antwoordt bijvoorbeeld met HTML, CSS, afbeeldingen en andere bestanden.
- Een URL verwijst naar een bron; HTTP is het protocol voor de aanvraag en het antwoord.
- Een pad in een `href` of `src` moet verwijzen naar de juiste plek in je project.
- Gebruik DevTools om de HTML-boom, toegepaste CSS, overschreven regels, afmetingen en consolefouten te controleren.

### HTML is structuur en betekenis

Gebruik HTML-elementen waarvoor ze bedoeld zijn:

- `header`, `nav`, `main`, `article`, `section` en `footer` geven structuur.
- `h1`–`h6` vormen een logische koppenhiërarchie.
- `p`, `ul`, `ol` en `li` zijn voor tekst en lijsten.
- `a` is een link; een knopachtige link blijft een link als ze navigeert.
- `img` toont een afbeelding; de `alt`-tekst beschrijft de inhoud wanneer die betekenis heeft.
- `class` benoemt een herbruikbare groep; `id` is uniek en kan ook het doel van een interne link zijn.

De browser zet HTML om in een DOM-boom. CSS selecteert elementen uit die boom. Als de opdracht zegt dat `index.html` niet mag worden gewijzigd, los je layout- en stylingproblemen op in CSS en verander je de gegeven structuur niet.

### HTML-startsjabloon en koppelingen

```html
<!doctype html>
<html lang="nl">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Paginatitel</title>
    <link rel="stylesheet" href="css/reset.css">
    <link rel="stylesheet" href="css/stijl.css">
  </head>
  <body>
    ...
  </body>
</html>
```

`lang` beschrijft de taal van de pagina; de viewportinstelling zorgt ervoor dat een mobiele browser de pagina op de apparaatbreedte weergeeft. Als een reset én je eigen stylesheet worden gebruikt, laad je de reset eerst.

## 3. CSS-basis, selectors en cascade

Een CSS-regel bestaat uit een selector en één of meer declaraties:

```css
.kaart {
  padding: 1rem;
  background-color: white;
}
```

### Selectors die je vaak gebruikt

| Selector | Selecteert |
|---|---|
| `p` | Alle elementen van dat type |
| `.kaart` | Elementen met class `kaart` |
| `#praktisch` | Het element met id `praktisch` |
| `.kaart p` | Paragrafen binnen `.kaart`, op elk niveau |
| `.kaart > p` | Alleen paragrafen die directe kinderen zijn |
| `h2 + p` | Een `p` direct na een `h2` met dezelfde ouder |
| `li:nth-child(odd)` | De oneven `li`-kinderen |
| `a:hover` | Een link waar de aanwijzer boven staat |
| `a:focus` | Een link die toetsenbordfocus heeft |
| `.kaart:not(:has(img))` | Een kaart die geen afbeelding bevat (moderne selector) |

Kies een selector die precies het bedoelde onderdeel raakt. Een komma begint een **nieuwe selector**: `nav a:hover, :focus` selecteert dus niet alleen gefocuste navigatielinks, maar alle gefocuste elementen.

### Cascade en specificiteit

Als meerdere regels dezelfde eigenschap instellen, bepaalt de cascade welke waarde wint. In grote lijnen:

1. Kijk of een declaratie belangrijker is gemaakt, bijvoorbeeld met `!important` (vermijd dit als gewone oplossing).
2. Vergelijk de specificiteit: `#id` weegt zwaarder dan `.class`/pseudo-class, die zwaarder wegen dan een elementselector.
3. Als specificiteit gelijk is, wint doorgaans de regel die later staat.

In DevTools kun je zien welke regel de uiteindelijke waarde levert en welke regels zijn doorgestreept. Probeer niet elk conflict met een steeds langere selector op te lossen; maak de selector liever juist en lokaal.

### Pseudo-states en toegankelijke links

Geef links die met muis én toetsenbord bediend worden een duidelijke hover- en focusstijl:

```css
nav a:hover,
nav a:focus {
  text-decoration: underline;
}
```

Gebruik geen globale `:focus` naast een specifieke hover-selector tenzij je echt alle gefocuste elementen bedoelt. `:focus-visible` kan ook gebruikt worden om de focusindicator vooral bij toetsenbordbediening te tonen.

## 4. CSS-eigenschappen en parameters: wat kies je wanneer?

### Eenheden

| Eenheid | Betekenis en geschikt gebruik |
|---|---|
| `px` | Een CSS-pixel. Handig voor dunne randen of kleine, vaste details; niet ideaal als basis voor alle afmetingen. |
| `rem` | Relatief aan de lettergrootte van het document (standaard meestal 16 px). Geschikt voor consistente tekst, padding en tussenruimte. |
| `em` | Relatief aan de lettergrootte van het element of de context. Handig voor proportionele details, maar kan door geneste elementen cumuleren. |
| `%` | Relatief aan een maat van de ouder. Geschikt voor flexibele breedtes; controleer altijd wat de referentie-ouder is. |
| `vw` / `vh` | Relatief aan de viewportbreedte/-hoogte. Bruikbaar voor viewportgebonden effecten, maar een vaste `vh`-hoogte kan inhoud afsnijden. |
| `fr` | Een deel van de vrije ruimte in CSS Grid, bijvoorbeeld `1fr 2fr`. |

Gebruik voor tekst en gewone tussenruimtes meestal `rem`, voor flexibele breedtes `%` of `fr`, en begrens content met `max-width`. Vermijd een vaste breedte die op een telefoon breder is dan het scherm.

### Kleuren en herbruikbare waarden

CSS custom properties (variabelen) maak je meestal aan op `:root`:

```css
:root {
  --papier: #f7f4ec;
  --inkt: #2b2b2b;
  --accent: #b5451b;
}

body {
  color: var(--inkt);
  background-color: var(--papier);
}
```

Geef variabelen namen die hun rol beschrijven en gebruik die namen consequent. Dat maakt kleur- en thema-aanpassingen eenvoudiger.

### Boxmodel: `width`, `height`, `padding`, `border`, `margin`

Een element bestaat uit content, padding, border en margin:

- `width` en `height` bepalen de contentmaat, tenzij `box-sizing` anders zegt.
- `padding` is ruimte **binnen** de rand.
- `border` is de rand.
- `margin` is ruimte **buiten** de rand.

De reset in labo 3–6 gebruikt:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Daardoor telt padding mee binnen de opgegeven breedte; dat maakt kolommen en kaarten beter voorspelbaar. Gebruik `margin` vooral om blokken uit elkaar te zetten of te centreren, bijvoorbeeld `margin-inline: auto`. Gebruik `gap` voor de ruimte tussen flex- of grid-items.

`max-width` begrenst een element zonder het op kleine schermen groter dan zijn ouder te maken. Een patroon voor leesbare content is bijvoorbeeld:

```css
main {
  width: 90%;
  max-width: 60rem;
  margin-inline: auto;
}
```

### `display`: hoe gedraagt een element zich?

| Waarde | Gebruik |
|---|---|
| `block` | Neemt doorgaans een volledige regel in; breedte en hoogte werken zoals verwacht. |
| `inline` | Loopt mee in tekst; `width` en `height` werken niet zoals bij een blok. `span` en `a` zijn standaard inline. |
| `inline-block` | Blijft in de tekststroom, maar kan wel afmetingen en padding krijgen. Let op de witruimte tussen inline-block-elementen. |
| `flex` | Maakt de kinderen in één dimensie flexibel uitlijnbaar. |
| `grid` | Maakt een raster in twee dimensies. |

Als je een `span` als badge, kleurvlak of sticker vormgeeft, moet je die vaak eerst `display: inline-block`, `inline-flex` of `grid` geven.

### Flexbox: één dimensie

Flexbox is geschikt voor bijvoorbeeld een navigatiebalk, een rij knoppen of elementen die naast elkaar moeten staan:

```css
nav ul {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
}
```

- `flex-direction`: hoofdas (`row` of `column`).
- `justify-content`: verdeling langs de hoofdas.
- `align-items`: uitlijning langs de dwarsas.
- `gap`: ruimte tussen items, zonder losse margins per item.
- `flex-wrap: wrap`: laat items naar een volgende regel gaan.
- `flex-grow`: hoeveel een item mag groeien.
- `flex-shrink`: hoeveel het item mag krimpen.
- `flex-basis`: uitgangsmaat voordat groei/krimp wordt toegepast.
- `flex: 1 1 12rem`: verkorte notatie voor groeien, krimpen en basismaat.
- `align-self`: wijkt voor één item af van `align-items`.
- `order`: verandert de visuele volgorde; gebruik dit niet achteloos als die volgorde dan niet meer overeenkomt met de lees-/toetsenbordvolgorde.

### CSS Grid: twee dimensies

Grid is geschikt voor een verzameling kaarten of een pagina met benoemde gebieden:

```css
.kaarten {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}
```

- `grid-template-columns` en `grid-template-rows` definiëren de sporen.
- `repeat(3, 1fr)` maakt drie gelijke kolommen.
- `minmax(0, 1fr)` voorkomt dat lange inhoud een kolom onbedoeld breder duwt.
- `gap` bepaalt de ruimte tussen rijen en kolommen.
- `grid-column: span 2` laat een item twee kolommen innemen.
- `grid-template-areas` benoemt plekken; `grid-area` koppelt een element aan zo'n plek.

```css
body {
  display: grid;
  grid-template-columns: 15rem minmax(0, 1fr);
  grid-template-areas:
    "header header"
    "aside  main"
    "footer footer";
}

header { grid-area: header; }
aside  { grid-area: aside; }
main   { grid-area: main; }
footer { grid-area: footer; }
```

Alleen `grid-area: main` toekennen is geen vervanging voor het uittekenen en toewijzen van een expliciet raster.

### Positionering en stapeling

| `position` | Gedrag |
|---|---|
| `static` | Normale documentstroom; dit is de standaard. |
| `relative` | Blijft op zijn plaats in de stroom, maar kan visueel verschoven worden. Wordt vaak gebruikt als anker voor absolute kinderen. |
| `absolute` | Haalt het element uit de normale stroom en positioneert het ten opzichte van de dichtstbijzijnde gepositioneerde voorouder. |
| `fixed` | Positioneert ten opzichte van de viewport. |
| `sticky` | Gedraagt zich eerst normaal en blijft daarna plakken binnen zijn scrollgebied. |

Voor stickers op een affiche: maak de affiche `position: relative` en positioneer de stickers `absolute` met `top`, `right`, `bottom` of `left`. Zo zijn de coördinaten relatief aan de affiche en niet aan toevallige tekst of de pagina. `z-index` regelt de stapelvolgorde binnen de relevante stacking context; een hogere waarde ligt niet automatisch boven elk element op de pagina.

### Afbeeldingen

- Laat de afbeelding standaard schalen met `max-width: 100%` als de verhouding behouden moet blijven.
- Wil je vaste uitsnedes in kaartjes, geef dan een passende `aspect-ratio` en `object-fit: cover`.
- `object-fit: contain` toont de volledige afbeelding, eventueel met lege ruimte.
- Forceer niet tegelijk een willekeurige `width` en `height` zonder te bepalen hoe de afbeelding moet worden aangepast.

## 5. Responsive design en testen

Responsive design is niet simpelweg “een mobiele media query toevoegen”. Het ontwerp moet zich aanpassen aan de beschikbare ruimte en bruikbaar blijven.

1. Begin met een layout voor smalle schermen.
2. Gebruik flexibele breedtes, `max-width`, wrapping en `gap`.
3. Voeg een media query toe wanneer de inhoud of layout daarom vraagt, niet omdat een bepaald toestel dat formaat heeft.
4. Voeg vanaf dat punt kolommen of andere desktopaanpassingen toe.
5. Test ook nét onder en boven elk breekpunt, plus een smalle telefoon en een brede desktop.
6. Controleer of tekst, links en kaarten niet overlappen, afgesneden worden of horizontaal scrollen.

Voorbeeld:

```css
.kaarten {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 48rem) {
  .kaarten {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 70rem) {
  .kaarten {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
```

Gebruik liever geen vaste `height` voor een hoofdsectie met variabele tekst. `min-height` laat de sectie meegroeien als de inhoud meer ruimte nodig heeft.

## 6. Feedback op jouw labo's

### Labo 2 — selectors, typografie en states

Je gebruikt kleuren als custom properties, zebra-kleuren met `:nth-child(odd)` en semantische selectors voor accenten. Dat past goed bij de opdracht.

**Verbeter eerst**

- `nav a:hover,:focus` is te breed: de tweede selector is een globale `:focus`. Schrijf `nav a:hover, nav a:focus`.
- De opdracht-comment in de HTML vraagt ook expliciet states voor links in `main` en `footer`. Je huidige CSS bevat die hover-/focusregels niet.
- De accent- en footerlinks krijgen daardoor niet alle gevraagde states.
- `--zebra` is een goede variabele; gebruik ook voor andere kleuren dezelfde consistente naamstijl.

Bijvoorbeeld:

```css
nav a:hover,
nav a:focus {
  color: var(--inkt);
  text-decoration: underline;
}

main a:hover,
main a:focus {
  color: var(--papier);
  background-color: var(--accent);
}

footer a:hover,
footer a:focus {
  color: var(--accent);
}
```

**Kernles:** controleer bij een selector met komma's ieder deel apart en vergelijk de uiteindelijke CSS met de gewenste states in de opdracht.

### Labo 3 — landingpagina, breedtes en uitlijning

De banner en kleuren zijn duidelijk, en je gebruikt de meegeleverde reset. De grootste problemen zitten in selectors die niet overeenkomen met de HTML en in de afbeelding-/layoutmaten.

**Verbeter eerst**

- `.bovenknop` bestaat niet in de HTML; het element heet `.bovenkop`. Daardoor krijgt die regel geen effect.
- `img { height: 3rem; }` maakt de afbeelding veel te laag of vervormt haar verhouding. Laat de hoogte automatisch bepalen of gebruik bewust `aspect-ratio` met `object-fit`.
- `.knop` is een inline link; `margin-top` heeft daarop niet het blokgedrag dat je waarschijnlijk verwacht. Geef de link `display: inline-block` en gebruik `padding`.
- `main { height: 80vh; }` kan inhoud afsnijden of veel lege ruimte opleveren. Gebruik bijvoorbeeld `min-height` als de sectie minstens zo hoog moet zijn.
- `article` en de afbeelding worden met `inline-block` naast elkaar gezet. Dat kan, maar is gevoeliger voor witruimte en breedteberekeningen dan Flexbox of Grid.
- Voeg een small-screen layout toe, zodat de tekst en afbeelding onder elkaar kunnen staan.

Een eenvoudiger aanpak voor de hoofdindeling:

```css
main {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 2rem;
  padding: 3rem;
}

.afbeelding img {
  width: 100%;
  height: auto;
}

.knop {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.75rem 1rem;
}

@media (max-width: 48rem) {
  main {
    grid-template-columns: 1fr;
  }
}
```

**Kernles:** classnamen moeten exact overeenkomen, en afbeeldingshoogtes mogen niet willekeurig worden vastgezet.

### Labo 4 — dierenkaarten en Grid

De kaartlayout is op desktop duidelijk: je gebruikt Grid, een `gap`, een kaartstijl en laat de uitgelichte kaart twee kolommen innemen.

**Verbeter eerst**

- `grid-template-columns: repeat(3, 1fr)` blijft drie kolommen afdwingen op elk scherm. Maak de basis één kolom en schakel op grotere breedtes over naar twee of drie.
- `.kaarten p, h2` selecteert alle `p`'s in `.kaarten`, maar ook **alle** `h2`-elementen op de pagina. Schrijf `.kaarten h2` of `.kaart h2` om de regel te beperken.
- `header a:hover,a:focus` heeft opnieuw een globale focus-selector. Beperk beide selectors tot de headerlinks.
- `nav li { display: inline; padding: 1rem; }` geeft minder controle over verticale padding en tussenruimte dan een flex-container met `gap`.
- Op mobiel moet de uitgelichte kaart niet per se twee kolommen blijven overspannen.
- Voeg ook zichtbare focusstijl toe voor navigatielinks en knoppen.

Bijvoorbeeld:

```css
.kaarten {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  padding: 0;
  list-style: none;
}

.uitgelicht {
  grid-column: auto;
}

@media (min-width: 48rem) {
  .kaarten {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .uitgelicht {
    grid-column: span 2;
  }
}

@media (min-width: 70rem) {
  .kaarten {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
```

**Kernles:** de desktopweergave is een goed begin; responsive kolommen en nauwkeurige selector-scope maken het robuuster.

### Labo 5 — koffiebar, pagina-grid en kaartgrid

Je gebruikt Grid voor kaarten, Flexbox voor de navigatie en benoemde `grid-area`-waarden op de paginaonderdelen. Dat zijn passende technieken.

**Verbeter eerst**

- Je kent `grid-area: header`, `aside`, `main` en `footer` toe op `body`-kinderen, maar tekent geen `grid-template-areas` uit. Definieer de gebieden en kolommen expliciet, zoals in het voorbeeld bij Grid hierboven.
- De pagina heeft geen mobiele variant: de zijbalk en drie kaartkolommen kunnen op smalle schermen te krap worden.
- De badge wordt met `position: relative; left: 15rem` verschoven. Dat is een vaste visuele verschuiving, geen verankering aan de kaart; op andere kaartbreedtes komt hij op de verkeerde plek. Maak de kaart `position: relative` en zet de badge absoluut met `top` en `right`.
- `.kaart:not(:has(img))` is een moderne selector. Gebruik die alleen als de browseromgeving van de opdracht hem ondersteunt; anders kun je de bedoelde kaart gericht een class geven als de HTML wel aangepast mag worden.
- `--gedemt` en `--ink` wijken af van de gebruikelijke Nederlandse namen en van de andere labo's (`gedempt`, `inkt`). Dat breekt de kleur niet zolang je dezelfde naam overal gebruikt, maar consistente tokens verkleinen typefouten.
- Voor afbeeldingen in kaarten: bepaal een vaste beeldverhouding en gebruik `object-fit: cover` als je gelijke uitsnedes wil.

**Kernles:** benoemde gebieden moeten deel uitmaken van een echt raster; positioneer een badge ten opzichte van zijn kaart, niet met een gok in pixels/rem.

### Labo 6 — affiche, stickers en positionering

Je hebt drie breedtevarianten geprobeerd en `z-index` gebruikt om stickers te laten overlappen. Het huidige CSS-bestand is echter het minst stabiele van de reeks.

**Verbeter eerst**

- De HTML gebruikt `<article class="affiche">`, maar je regels stylen vooral `body` en `article`; er ontbreekt een duidelijke basisstijl voor `.affiche` als poster.
- `body` heeft de afficheblauwe achtergrond en een vaste breedte van `28rem`; zo wordt de volledige pagina de poster. De buitenruimte rond de poster kan daardoor niet goed worden vormgegeven.
- De basisstijl hoort mobile-first te zijn. Geef `body` de donkere pagina-achtergrond en `.affiche` zelf de blauwe achtergrond, begrensde breedte en verhouding.
- `.sticker` is een inline `span`. Geef stickers `display: grid` of `inline-flex` zodat hoogte, breedte en centrering voorspelbaar zijn.
- `position: relative` plus grote `top`- en `left`-waarden verschuift elk element vanuit zijn plek in de tekststroom. Daardoor stapelen offsets zich op en verschilt het resultaat per breedte.
- Gebruik de poster als anker: `.affiche { position: relative; }` en `.sticker { position: absolute; }`. Positioneer elke sticker met coördinaten binnen die poster.
- De regels in `@media (min-width: 800px)` en `1000px` bevatten opnieuw losse grote verschuivingen. Media queries zouden de layoutvorm aanpassen; de stickerposities zelf moeten postergebonden blijven.
- `--blauw` bevat een donkere kleur en lijkt ongebruikt; hernoem of verwijder ongebruikte variabelen.

Een stabielere basis (pas breedte/verhouding aan de referentie van de opdracht aan):

```css
body {
  min-height: 100vh;
  margin: 0;
  display: grid;
  place-items: start center;
  padding: 2rem 1rem;
  background-color: var(--donker);
}

.affiche {
  position: relative;
  isolation: isolate;
  width: min(100%, 27rem);
  aspect-ratio: 3 / 4;
  padding: 2rem;
  background-color: var(--affiche);
}

.sticker {
  position: absolute;
  display: grid;
  place-items: center;
  text-align: center;
}
```

Daarna geef je `.prijs`, `.datum`, `.uitverkocht` en `.logo` elk hun eigen `top`/`right`/`bottom`/`left`-positie ten opzichte van `.affiche`. Pas een positie pas aan nadat je de postermaat hebt gecontroleerd.

**Kernles:** laat de inhoud eerst een betrouwbare container vormen; positioneer versieringen daarna absoluut binnen die container.

## 7. Wat je eerst moet oefenen

Op basis van je huidige labo's is deze volgorde het efficiëntst:

1. **Selectors en states:** comma-selectors juist begrenzen; `:hover` én `:focus` controleren.
2. **Boxmodel en inline/block:** begrijpen waarom `span`, links, padding en `width` zich anders gedragen.
3. **Flexbox/Grid kiezen:** Flexbox voor één as; Grid voor rijen én kolommen of paginagebieden.
4. **Responsive basis:** smalle layout eerst, daarna kolommen toevoegen bij een passend breekpunt.
5. **Positionering:** eerst een positioned parent, dan absolute kinderen; niet alles oplossen met grote relatieve offsets.
6. **Controleren in DevTools:** inspecteer computed styles, test schermbreedtes en maak screenshots opnieuw na een CSS-wijziging.

## 8. Korte checklist voor elke opdracht

- Heb ik de gegeven HTML intact gelaten als dat gevraagd is?
- Kloppen class- en id-namen exact met de HTML?
- Raken selectors alleen de onderdelen die ik bedoel?
- Zijn hover- en focusstates aanwezig waar de opdracht ze vraagt?
- Begrijp ik hoe padding, border en margin de maat beïnvloeden?
- Past de layout bij Flexbox (één dimensie) of Grid (twee dimensies)?
- Is de layout bruikbaar op smalle én brede schermen?
- Hebben afbeeldingen hun verhouding behouden?
- Zijn positionele offsets relatief aan de juiste container?
- Heb ik de browserweergave en DevTools gecontroleerd, niet alleen naar de CSS gekeken?
