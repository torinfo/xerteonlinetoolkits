const saveButton = document.querySelector("#save");

let originalCssText = null;
let openedFileName = "";
let openedFileHandle = null;
saveButton.disabled = true;


const changes = new Map();
const originalColors = new Map();



const status = document.querySelector("#status");

status.textContent = "De editor is gestart";

const preview = document.querySelector("#preview");

function updateSaveButton() {
  saveButton.disabled =
    openedFileHandle === null || changes.size === 0;
}

function 	updateThemeColor(name, value) {
  const previewDocument = preview.contentDocument;
  const originalColor = 	originalColors.get(name);

  if (!previewDocument || !originalColor) {
    return;
  }

  if (value.toLowerCase() === originalColor.toLowerCase()) {
    changes.delete(name);
    previewDocument.documentElement.style.removeProperty(name);
  } else {
    changes.set(name, value);
    previewDocument.documentElement.style.setProperty(name, value);
  }

  updateSaveButton();

  status.textContent = changes.size > 0
    ? "Wijzigingen nog niet opgeslagen."
    : "Geen wijzigingen.";
}

function showHeaderPreview(content = `
  <section class="welcome-content">
    <h2>Welkom bij Xerte</h2>
    <p>
      Dit is een voorbeeld van je leerobject.
      Hier zie je de header, hoofdtekst en navigatiebalk
      samen in jouw thema.
    </p>
  </section>
`, pageTitle = "Welkom bij Xerte") {
  preview.srcdoc = `
    <!DOCTYPE html>
    <html lang="nl">
      <head>
        <meta charset="UTF-8">

        <link
          rel="stylesheet"
          href="../modules/xerte/parent_templates/Nottingham/common_html5/fontawesome-5.6.3/css/all.min.css"
        >

        <link rel="stylesheet" href="./thema/dlearning.css">
        <link rel="stylesheet" href="./preview.css">

        <style>
          /* Font voor de iconen die dlearning.css invoegt. */
          #x_footerBlock .ui-icon {
            display: inline-block;
            font-family: var(--theme-secondary-font-family);
            font-weight: 900;
            font-style: normal;
            line-height: 1;
          }
        </style>
      </head>

      <body>
        <div id="x_mainHolder">

          <header id="x_headerBlock">
            <p>Xerte Online Toolkits</p>
            <h1>${pageTitle}</h1>
          </header>

          <main id="x_pageHolder">
            <div id="x_pageDiv">
              ${content}
            </div>
          </main>

          <footer id="x_footerBlock">
            <div class="footer-tools">
              <button
                id="x_footerChevron"
                type="button"
                aria-label="Extra hulpmiddelen"
              >
                <span
                  class="fas fa-angle-double-left"
                  aria-hidden="true"
                ></span>
              </button>

              <button
                id="x_introBtn"
                type="button"
                aria-label="Informatie"
              >
                <span class="ui-icon" aria-hidden="true"></span>
              </button>

              <button
                id="x_glossaryBtn"
                type="button"
                aria-label="Woordenlijst"
              >
                <span class="ui-icon" aria-hidden="true"></span>
              </button>

              <button
                id="x_helpBtn"
                type="button"
                aria-label="Help"
              >
                <span class="ui-icon" aria-hidden="true"></span>
              </button>

              <button
                id="x_colourChangerBtn"
                type="button"
                aria-label="Contrast"
              >
                <span class="ui-icon" aria-hidden="true"></span>
              </button>
            </div>

            <div id="x_footerProgress">
              <div
                class="pbContainer"
                role="progressbar"
                aria-label="Voortgang"
                aria-valuemin="0"
                aria-valuemax="100"
                aria-valuenow="10"
              >
                <div class="pbBar"></div>
              </div>

              <span class="pbTxt">10% compleet</span>
            </div>

            <div class="footer-navigation">
              <button
                id="x_menuBtn"
                type="button"
                aria-label="Inhoudsopgave"
              >
                <span class="ui-icon" aria-hidden="true"></span>
              </button>

              <button
                id="x_prevBtn"
                type="button"
                aria-label="Vorige pagina"
              >
                <span class="ui-icon" aria-hidden="true"></span>
              </button>

              <span id="x_pageNo">1 / 10</span>

              <button
                id="x_nextBtn"
                type="button"
                aria-label="Volgende pagina"
              >
                <span class="ui-icon" aria-hidden="true"></span>
              </button>
            </div>
          </footer>

        </div>
      </body>
    </html>
  `;
}
const componentSelect = document.querySelector("#component");

const componentGroups = [
  {
    label: "Voorbeeldpagina’s",
    items: [
      { key: "navigation", label: "Header/Footer en UI Icons" },
      { key: "panels", label: "Navigatoren en Panelen" },
      { key: "buttonNavigator", label: "Knop navigator" },
      { key: "buttons", label: "Buttons en Labels" },
      /*{ key: "accordion_lists", label: "Accordeon en lijsten" },*/
      { key: "tables", label: "Tabellen" },
      { key: "images", label: "Afbeeldingenreeks" },
      /*{ key: "interactions", label: "Interacties" }*/
    ]
  },
  {
  label: "Spelletjes",
  items: [
    { key: "crossword", label: "Kruiswoordpuzzel" },
    { key: "wordsearch", label: "Woordzoeker" },
    { key: "hangman", label: "Galgje" },
    { key: "memory", label: "Memory" }
  ]
  },
  {
    label: "Extra eigenschappen",
    items: [
      { key: "glossary", label: "Glossary / woordenlijst" },
      { key: "dialog", label: "Dialoogvensters" },
      { key: "sidebar", label: "Zijpaneel" },
      { key: "resources", label: "Timer, bronnen en linkjes" },
     /* { key: "audio", label: "Audio" },*/
    ]
  }
];

// Andere pagina’s activeren we zodra hun voorbeeld werkt.
const availableComponents = new Set([
  "navigation",
  "panels",
  "buttonNavigator",
  "buttons",
  "tables",
  "images",
  "glossary",
  "dialog",
  "sidebar",
  "crossword",
  "wordsearch",
  "hangman",
  "memory",
  "resources"
]);

// Maak het menu leeg voordat we de nieuwe opties toevoegen.
componentSelect.replaceChildren();

// Bouw de groepskopjes en hun opties.
for (const group of componentGroups) {
  const optionGroup = document.createElement("optgroup");
  optionGroup.label = group.label;

  for (const item of group.items) {
    const option = document.createElement("option");

    option.value = item.key;
    option.textContent = item.label;
    option.disabled = !availableComponents.has(item.key);

    optionGroup.appendChild(option);
  }

  componentSelect.appendChild(optionGroup);
}

componentSelect.value = "navigation";

function showPanelsPreview() {
  showHeaderPreview(`
    <div class="tab-preview x_nav_page">
      <div id="pageContents" class="tab">

        <section id="navHolder" class="panel tab-description">
          <p>
            De Tab navigator presenteert een reeks tabbladen,
            bijvoorbeeld rondom een specifiek thema.
            Elk tabblad kan tekst en afbeeldingen bevatten.
          </p>
        </section>

        <div class="ui-tabs tab-example">
          <ul id="tabHolder" class="ui-tabs-nav">
            <li class="navChildTitle ui-state-default ui-tabs-active">
              <a>Xerte Online Toolkits</a>
            </li>

            <li class="navChildTitle ui-state-default">
              <a>Bootstrap</a>
            </li>

            <li class="navChildTitle ui-state-default">
              <a>Beslisboom</a>
            </li>
          </ul>

          <section class="ui-tabs-panel panel tab-content">
            <p>
              Het 'originele' Xerte Online Toolkits template
              (dat hebben we gebruikt voor dit voorbeeldproject).
              Ideaal om verschillende content te tonen en daar
              interactiviteiten aan toe te voegen.
              Er zijn meer dan 70 paginatypes beschikbaar.
            </p>
          </section>
        </div>

      </div>
    </div>
  `, "Navigatoren: Tab navigator");
}

function showButtonNavigatorPreview() {
  showHeaderPreview(`
    <div class="button-navigator-preview x_nav_page">
      <div id="pageContents" class="button">

        <section id="textHolder">
          <p>
            De Knop navigator presenteert een aantal subpagina's
            voor het weergeven van informatie rondom een bepaald
            onderwerp. Elke subpagina kan tekst en afbeeldingen
            bevatten en is toegankelijk door op de bijbehorende
            knop te klikken.
          </p>
        </section>

        <section id="navHolder" class="panel">

          <div class="button-navigator-buttons">

            <button type="button"
                    class="ui-button selected"
                    data-nav-button="0"
                    aria-pressed="true">
              Xerte Online Toolkits
            </button>

            <button type="button"
                    class="ui-button"
                    data-nav-button="1"
                    aria-pressed="false">
              Bootstrap
            </button>

            <button type="button"
                    class="ui-button"
                    data-nav-button="2"
                    aria-pressed="false">
              Beslisboom
            </button>

          </div>

          <div class="button-navigator-content">

            <div data-nav-page="0">
              <p>
                Het 'originele' Xerte Online Toolkits template
                (dat hebben we gebruikt voor dit voorbeeldproject).
                Ideaal om verschillende content te tonen en daar
                interactiviteiten aan toe te voegen.
                Er zijn meer dan 70 paginatypes beschikbaar.
              </p>
            </div>

            <div data-nav-page="1" hidden>
              <p>
                Met het Bootstrap-template kun je interactieve
                en responsive leerobjecten maken.
              </p>
            </div>

            <div data-nav-page="2" hidden>
              <p>
                Met een beslisboom kunnen deelnemers verschillende
                keuzes maken en een eigen leerroute volgen.
              </p>
            </div>

          </div>

        </section>

      </div>
    </div>
  `, "Navigatoren: Knop navigator");
}


function showButtonsPreview() {
  showHeaderPreview(`
    <div class="categories-preview x_categories_page">

      <div class="categories-introduction">
        <div class="categories-description">
          <p>
            Door deze interactieve pagina kunnen deelnemers items
            in een aantal verschillende categorieën plaatsen.
          </p>

          <p>
            Er is geen limiet aan het aantal categorieën
            (of items in elke categorie), maar vergeet niet
            te kijken of het op de pagina past.
          </p>
        </div>

        <div id="labelHolder">
          <div class="label panel">Banjo</div>
        </div>
      </div>

      <div id="categoryHolder">
        <section class="category panel">
          <h3>Snaar</h3>
        </section>

        <section class="category panel">
          <h3>Hout</h3>
        </section>

        <section class="category panel">
          <h3>Koper</h3>
        </section>

        <section class="category panel">
          <h3>Percussie</h3>
        </section>
      </div>

      <div class="categories-actions">
        <button type="button" class="ui-button">
          Controleer antwoorden
        </button>
      </div>

    </div>
  `, "Interactiviteit: Categorieën");
}

const buttonLabelFields = [
  {
    group: "buttons",
    id: "buttonBackground",
    label: "Achtergrondkleur",
    variable: "--theme-button-background"
  },
  {
    group: "buttons",
    id: "buttonText",
    label: "Tekstkleur",
    variable: "--theme-button-text"
  },
  {
    group: "buttons",
    id: "buttonHoverBackground",
    label: "Achtergrond bij aanwijzen",
    variable: "--theme-button-hover-background"
  },
  {
    group: "buttons",
    id: "buttonHoverText",
    label: "Tekst bij aanwijzen",
    variable: "--theme-button-hover-text"
  },
  {
    group: "labels",
    id: "labelBackground",
    label: "Achtergrondkleur",
    variable: "--theme-label-background"
  },
  {
    group: "labels",
    id: "labelText",
    label: "Tekstkleur",
    variable: "--theme-label-text"
  },
  {
    group: "labels",
    id: "labelBorder",
    label: "Randkleur",
    variable: "--theme-label-border"
  },
  {
  group: "labels",
  id: "labelBorderSelected",
  label: "Randkleur bij selectie",
  variable: "--theme-label-selected-border"
  },
  {
    group: "labels",
    id: "labelShadow",
    label: "Schaduwkleur",
    variable: "--theme-label-box-shadow"
  }
];

function showButtonsControls() {
  const selection = document.querySelector("#selection");
  const controls = document.querySelector("#controls");

  if (selection) {
    selection.textContent = "Buttons en labels";
  }

  document.querySelector("#count").textContent =
    "Knop- en labelinstellingen";

  const groups = [
    {
      key: "buttons",
      title: "Buttons",
      selector: ".categories-actions .ui-button"
    },
    {
      key: "labels",
      title: "Labels",
      selector: ".x_categories_page .label.panel"
    }
  ];

  controls.innerHTML = groups.map(group => `
    <details class="settings-group" data-part="${group.key}" open>
      <summary>${group.title}</summary>


      ${buttonLabelFields
        .filter(field => field.group === group.key)
        .map(field => `
          <div class="row">
            <label for="${field.id}">${field.label}</label>
            <div class="name">${field.variable}</div>

            <div class="entry">
              <input id="${field.id}" type="color" disabled>
            </div>
          </div>
        `).join("")}
    </details>
  `).join("");
}

const tableFields = [
  {
    id: "tableHeaderBackground",
    label: "Achtergrond tabelkop en totaalrij",
    variable: "--theme-table-header-footer-background"
  },
  {
    id: "tableHeaderText",
    label: "Tekst tabelkop en totaalrij",
    variable: "--theme-table-header-footer-text"
  },
  {
    id: "tableRowBackground",
    label: "Achtergrond gewone rijen",
    variable: "--theme-table-tr-background"
  },
  {
    id: "tableRowText",
    label: "Tekst gewone rijen",
    variable: "--theme-table-tr-text"
  },
  {
    id: "tableShadedBackground",
    label: "Achtergrond afwisselende rijen",
    variable: "--theme-table-tr-shaded-background"
  },
  {
    id: "tableGridBorder",
    label: "Randen gewone cellen",
    variable: "--theme-table-full-grid-border-color"
  },
  {
    id: "tableHeaderBorder",
    label: "Randen tabelkop en totaalrij",
    variable: "--theme-table-full-grid--shaded-th-tr-last-child-td-border-color"
  }
];

function showTablesControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Tabellen";
  }

  document.querySelector("#count").textContent = "Tabelinstellingen";

  document.querySelector("#controls").innerHTML = `
    <details class="settings-group" open>
      <summary>Tabel</summary>


      ${tableFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>
          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}
    </details>
  `;
}

function showTablesPreview() {
  showHeaderPreview(`
    <div class="tables-preview x_table_page">

      <div class="table-description">
        <p>
          Deze pagina wordt gebruikt om tabellen met gegevens
          te maken en te tonen.
        </p>

        <p>
          Je kunt met de <strong>WYSIWYG</strong>-editor ook
          eenvoudig HTML-tabellen toevoegen op andere pagina's
          in het tekstveld.
        </p>
      </div>

      <div class="table-example panel">
        <table class="header footer shaded full">
          <caption>
            Universiteit van Nottingham
            Aantal studenten 2015/16 (UK)
          </caption>

          <thead>
            <tr>
              <th scope="col">Studie modus</th>
              <th scope="col">Fulltime</th>
              <th scope="col">Parttime</th>
              <th scope="col">Totaal</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Foundation</td>
              <td>250</td>
              <td>3</td>
              <td>253</td>
            </tr>

            <tr class="shaded">
              <td>Undergraduate</td>
              <td>22,697</td>
              <td>646</td>
              <td>23,343</td>
            </tr>

            <tr>
              <td>Postgraduate Taught</td>
              <td>2,820</td>
              <td>2,449</td>
              <td>5,269</td>
            </tr>

            <tr class="shaded">
              <td>Postgraduate Research</td>
              <td>2,780</td>
              <td>379</td>
              <td>3,159</td>
            </tr>

            <tr>
              <td>Overig</td>
              <td>528</td>
              <td>883</td>
              <td>1,411</td>
            </tr>

            <tr class="table-total">
              <td>Totalen</td>
              <td>29,075</td>
              <td>4,360</td>
              <td>33,435</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  `, "Grafieken: Tabel");
}

const imageFields = [
  {
    id: "imageThumbnailSelected",
    label: "Geselecteerde miniatuur",
    variable: "--theme-thumbnail-current-background"
  },
  {
    id: "imageThumbnailHover",
    label: "Gemarkeerde miniatuur",
    variable: "--theme-thumbnail-highlight-background"
  },
  {
    id: "imageDivider",
    label: "Scheidingslijn onder miniaturen",
    variable: "--theme-media-image-sequence-divider-background"
  },
  {
    id: "imageSliderBackground",
    label: "Verticale bedieningsbalk",
    variable: "--theme-media-image-sequence-ui-slider-background"
  },
  {
    id: "imageSliderHandle",
    label: "Bolletje bedieningsbalk",
    variable: "--theme-media-image-sequence-ui-slider-handle-background"
  },
  {
    id: "imageSliderHandleBorder",
    label: "Randkleur bolletje",
    variable: "--theme-media-image-sequence-ui-slider-handle-border",
    type: "border"
  },
  {
    id: "imageSliderHandleHoverBorder",
    label: "Rand bolletje bij aanwijzen (in Xerte alleen op de Opinie-pagina; hier als voorbeeld)",
    variable: "--theme-media-image-sequence-ui-slider-handle-hover-border"
  },
  {
    id: "imageMagnifyBackground",
    label: "Achtergrond vergrootglasschakelaar",
    variable: "--theme-media-image-sequence-search-off-background"
  }
];

function showImagesControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Afbeeldingenreeks";
  }

  document.querySelector("#count").textContent =
    "Instellingen afbeeldingenreeks";

  document.querySelector("#controls").innerHTML = `
    <details class="settings-group" open>
      <summary>Afbeeldingenreeks</summary>

      ${imageFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>
          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}
    </details>
  `;
}

function showImagesPreview() {
  const imagePath =
    "../USER-FILES/6-Achraf-Nottingham/media/image_sequence_examples/";

  showHeaderPreview(`
    <div class="images-preview x_imageSequence_page">

      <div id="controlBar">
        <div id="seriesHolder">
          ${[3, 2, 1, 3].map((number, index) => `
            <button
              type="button"
              class="thumbs ${index === 0 ? "selected" : ""}"
              aria-label="Afbeelding ${index + 1}"
            >
              <img
                src="${imagePath}thumbnail${number}.png"
                alt="CT-scan ${index + 1}"
              >
            </button>
          `).join("")}
        </div>
      </div>

      <div class="image-sequence-columns">
        <section class="sequence-viewer panel">

          <div class="sequence-image-area">
            <img
              class="sequence-main-image"
              src="${imagePath}series3/CT_of_a_normal_brain,_sagittal_1.png"
              alt="CT-scan van de hersenen"
            >

            <div class="sliderBar ui-slider ui-slider-vertical">
              <span class="ui-slider-handle"></span>
            </div>
          </div>

          <div class="sequence-controls">
            <div class="sequence-playback">
              <button
                type="button"
                class="resetBtn ui-button"
                aria-label="Herstart"
              >
                <span class="fas fa-sync-alt" aria-hidden="true"></span>
              </button>

              <button
                type="button"
                class="playBtn ui-button"
                aria-label="Afspelen"
              >
                <span class="fas fa-play" aria-hidden="true"></span>
              </button>
            </div>

            <div class="sequence-magnify" aria-hidden="true">
              <span class="fas fa-search"></span>
              <span class="sequence-switch">
                <span class="slider round"></span>
              </span>
            </div>
          </div>

        </section>

        <section id="infoHolder">
          <h3>Afbeelding reeks pagina</h3>

          <p>
            Deze pagina maakt een animatie van een reeks afbeeldingen.
            Dat kan een enkele reeks zijn of ze kunnen met anderen
            worden gegroepeerd in casussen.
          </p>

          <p>
            Speel de afbeeldingen reeks aan de linkerkant af door op
            de afspeelknop te klikken, de bedieningsbalk aan de
            rechterkant omhoog en omlaag te bewegen of door met je
            muiswiel te scrollen terwijl je over de afbeelding beweegt.
          </p>

          <p>
            De afbeeldingen op deze pagina zijn afkomstig van een
            CT-scan. Klik op de thumbnails in de balk hierboven om
            alternatieve weergaven te bekijken.
          </p>
        </section>
      </div>

    </div>
  `, "Media: Afbeelding reeks");
}

const glossaryFields = [
  {
    id: "glossaryText",
    label: "Tekstkleur gemarkeerd woord",
    variable: "--theme-glossary-text"
  },
  {
    id: "glossaryHoverText",
    label: "Tekstkleur woord bij aanwijzen",
    variable: "--theme-glossary-hover-background"
  },
  {
    id: "glossaryTooltipBackground",
    label: "Achtergrond uitlegvenster",
    variable: "--theme-glossary-tooltip-background"
  },
  {
    id: "glossaryTooltipText",
    label: "Tekstkleur uitlegvenster",
    variable: "--theme-glossary-tooltip-text"
  },
  {
    id: "glossaryTooltipBorder",
    label: "Randkleur uitlegvenster",
    variable: "--theme-glossary-tooltip-border"
  }
];

function showGlossaryControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Woordenlijst";
  }

  document.querySelector("#count").textContent =
    "Instellingen woordenlijst";

  document.querySelector("#controls").innerHTML = `
    <details class="settings-group" open>
      <summary>Woordenlijst</summary>

      ${glossaryFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>
          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}
    </details>
  `;
}

function showGlossaryPreview() {
  showHeaderPreview(`
    <div class="glossary-preview">

      <p>
        Op deze pagina kun je gewoon tekst zonder opmaak plaatsen
        en hoef je geen media, zoals afbeeldingen, aan de pagina
        toe te voegen. Als je afbeeldingen aan een pagina met
        'platte' tekst wilt toevoegen, kun je dit doen met behulp
        van de
        <span class="glossary-example">
          <span
            class="x_glossary"
            tabindex="0"
            aria-describedby="x_glossaryHover"
          >WYSIWYG</span><span
            id="x_glossaryHover"
            class="x_tooltip"
            role="tooltip"
          >
            <strong>WYSIWYG:</strong><br>
            De 'What You See Is What You Get' (wat je ziet is
            wat je krijgt) knoppenbalk maakt het mogelijk om
            content zoals afbeeldingen toe te voegen in tekstvelden.
            <br><br>
            Ga naar de WYSIWYG knoppenbalk door rechtsboven in
            het tekstveld van de editor op het pijltje te klikken.
          </span>
        </span>-werkbalk in de editor.
      </p>

      <p>
        Als je veel tekst op één pagina hebt, kun je deze beter
        opsplitsen over meerdere pagina's of in subpagina's
        plaatsen met behulp van een van de navigator pagina's.
      </p>

      <p>
        <span class="fas fa-star" aria-hidden="true"></span>
        Het is mogelijk om een woordenlijst in het leerobject
        op te nemen. Wanneer op een pagina een woord of zin uit
        de woordenlijst wordt gevonden, wordt dit gemarkeerd.
      </p>

      <p>
        In deze preview blijft de uitleg bij WYSIWYG openstaan,
        zodat je de achtergrondkleur, tekstkleur en randkleur
        van het uitlegvenster kunt bekijken.
      </p>

    </div>
  `, "Tekst: Tekst");
}

const dialogFields = [
  {
    group: "dialog",
    id: "dialogHeaderBackground",
    label: "Achtergrond titelbalk",
    variable: "--theme-dialog-header-background"
  },
  {
    group: "dialog",
    id: "dialogHeaderText",
    label: "Tekstkleur titelbalk",
    variable: "--theme-dialog-header-text"
  },
  {
    group: "dialog",
    id: "dialogBorder",
    label: "Randkleur venster",
    variable: "--theme-dialog-border"
  },
  {
    group: "dialog",
    id: "dialogCloseBackground",
    label: "Achtergrond sluitknop",
    variable: "--theme-dialog-close-background"
  },
  {
    group: "dialog",
    id: "dialogCloseText",
    label: "Kleur kruisje",
    variable: "--theme-dialog-close-text"
  },
  {
    group: "dialog",
    id: "dialogCloseHoverText",
    label: "Kleur kruisje bij aanwijzen",
    variable: "--theme-dialog-close-hover-text"
  },
  {
    group: "toc",
    id: "tocItemBackground",
    label: "Achtergrond menu-item",
    variable: "--theme-dialog-menu-item-background"
  },
  {
    group: "toc",
    id: "tocItemText",
    label: "Tekstkleur menu-item",
    variable: "--theme-dialog-menu-item-text"
  },
  {
    group: "toc",
    id: "tocItemBorder",
    label: "Randkleur menu-item",
    variable: "--theme-dialog-menu-item-border"
  },
  {
    group: "toc",
    id: "tocItemHoverBackground",
    label: "Achtergrond bij aanwijzen",
    variable: "--theme-dialog-menu-item-hover-background"
  },
  {
    group: "toc",
    id: "tocItemHoverText",
    label: "Tekstkleur bij aanwijzen",
    variable: "--theme-dialog-menu-item-hover-text"
  },
  {
    group: "toc",
    id: "tocItemHoverBorder",
    label: "Randkleur bij aanwijzen",
    variable: "--theme-dialog-menu-item-hover-border"
  },
  {
    group: "toc",
    id: "tocItemCurrentBorder",
    label: "Randkleur huidige pagina",
    variable: "--theme-dialog-menu-item-current-border"
  }
];

function showDialogControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Dialoogvenster en inhoudsopgave";
  }

  document.querySelector("#count").textContent =
    "Instellingen dialoogvenster en TOC-menu";

  const groups = [
    { key: "dialog", title: "Dialoogvenster" },
    { key: "toc", title: "Inhoudsopgave" }
  ];

  document.querySelector("#controls").innerHTML =
    groups.map(group => `
      <details class="settings-group" open>
        <summary>${group.title}</summary>

        ${dialogFields
          .filter(field => field.group === group.key)
          .map(field => `
            <div class="row">
              <label for="${field.id}">${field.label}</label>
              <div class="name">${field.variable}</div>

              <div class="entry">
                <input id="${field.id}" type="color" disabled>
              </div>
            </div>
          `).join("")}
      </details>
    `).join("");
}

function showDialogPreview() {
  const pages = [
    "Text: Titelpagina",
    "Categorieën van pagina types",
    "Tekst pagina's",
    "Tekst: Bullets",
    "Tekst: Kolommen",
    "Tekst: Oriëntatie",
    "Tekst: Samenvatting",
    "Tekst: Tekst",
    "Tekst: Titel pagina",
    "Media pagina's",
    "Media: Afbeelding 360°",
    "Media: Afbeelding reeks"
  ];

  showHeaderPreview(`
    <div class="dialog-preview">

      <section
        class="ui-dialog ui-widget toc-example"
        role="dialog"
        aria-labelledby="tocPreviewTitle"
      >
        <div class="ui-dialog-titlebar ui-widget-header">
          <span id="tocPreviewTitle" class="ui-dialog-title">
            Table of Contents
          </span>

          <button
            type="button"
            class="ui-dialog-titlebar-close ui-widget"
            aria-label="Sluiten"
          >
            <span class="fas fa-times" aria-hidden="true"></span>
          </button>
        </div>

        <div class="ui-dialog-content">
          <div id="menuItems">
            ${pages.map((title, index) => `
              <button
                type="button"
                class="menuItem ${index === 0 ? "current" : ""}"
                ${index === 0 ? 'aria-current="page"' : ""}
              >
                <span>${index + 1} ${title}</span>

                ${index === 0 ? `
                  <span
                    class="fas fa-check-circle"
                    aria-hidden="true"
                  ></span>
                ` : ""}
              </button>
            `).join("")}
          </div>
        </div>
      </section>

    </div>
  `, "Text: Titelpagina");
}

const sidebarFields = [
  {
    id: "sidebarBackground",
    label: "Achtergrond zijpaneel",
    variable: "--theme-sidebar-background"
  },
  {
    id: "sidebarToggleBackground",
    label: "Achtergrond inklapknop",
    variable: "--theme-sidebar-toggle-button-background"
  },
  {
    id: "sidebarToggleText",
    label: "Icoonkleur inklapknop",
    variable: "--theme-sidebar-toggle-button-text"
  },
  {
    id: "sidebarToggleHoverBackground",
    label: "Achtergrond inklapknop bij aanwijzen",
    variable: "--theme-sidebar-toggle-button-hover-background"
  },
  {
    id: "sidebarToggleHoverText",
    label: "Icoonkleur inklapknop bij aanwijzen",
    variable: "--theme-sidebar-toggle-button-hover-text"
  },
  {
    id: "sidebarMenuBackground",
    label: "Achtergrond menu-item",
    variable: "--theme-dialog-menu-item-background"
  },
  {
    id: "sidebarMenuText",
    label: "Tekstkleur menu-item",
    variable: "--theme-dialog-menu-item-text"
  },
  {
    id: "sidebarMenuBorder",
    label: "Randkleur menu-item",
    variable: "--theme-dialog-menu-item-border"
  },
  {
    id: "sidebarMenuHoverBackground",
    label: "Achtergrond menu-item bij aanwijzen",
    variable: "--theme-dialog-menu-item-hover-background"
  },
  {
    id: "sidebarMenuHoverText",
    label: "Tekstkleur menu-item bij aanwijzen",
    variable: "--theme-dialog-menu-item-hover-text"
  },
  {
    id: "sidebarMenuHoverBorder",
    label: "Randkleur menu-item bij aanwijzen",
    variable: "--theme-dialog-menu-item-hover-border"
  },
  {
    id: "sidebarMenuCurrentBorder",
    label: "Randkleur huidige pagina",
    variable: "--theme-dialog-menu-item-current-border"
  }
];

function showSidebarControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Zijpaneel";
  }

  document.querySelector("#count").textContent =
    "Instellingen zijpaneel";

  document.querySelector("#controls").innerHTML = `
    <p>
      De menu-itemkleuren worden gedeeld met de inhoudsopgave
       in het dialoogvenster.
    </p>

    <details class="settings-group" open>
      <summary>Zijpaneel</summary>

      ${sidebarFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>
          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}
    </details>
  `;
}

function showSidebarPreview() {
  const pages = [
    "Text: Titelpagina",
    "Categorieën van pagina types",
    "Tekst pagina's",
    "Tekst: Bullets",
    "Tekst: Kolommen",
    "Tekst: Oriëntatie",
    "Tekst: Samenvatting",
    "Tekst: Tekst",
    "Tekst: Titel pagina",
    "Media pagina's",
    "Media: Afbeelding 360°",
    "Media: Afbeelding reeks",
    "Media: Afbeelding, tekst en geluid",
    "Media: Afbeelding vergelijker",
    "Media: Afbeelding viewer",
    "Media: Audio slideshow",
    "Media: Flickr slideshow",
    "Media: Geavanceerde afbeelding"
  ];

  showHeaderPreview(`
    <aside id="x_sideBar" aria-label="Inhoudsopgave">
      <div id="menuItems">
        ${pages.map((title, index) => `
          <button
            type="button"
            class="menuItem ${index === 0 ? "current" : ""}"
            ${index === 0 ? 'aria-current="page"' : ""}
          >
            <span>${index + 1} ${title}</span>

            ${index === 0 ? `
              <span
                class="fas fa-check-circle"
                aria-hidden="true"
              ></span>
            ` : ""}
          </button>
        `).join("")}
      </div>
    </aside>

    <button
      id="x_sideBarToggleBtn"
      type="button"
      aria-label="Zijpaneel inklappen"
    >
      <span class="fas fa-angle-double-left" aria-hidden="true"></span>
    </button>

    <section class="sidebar-title-page">
      <h2>
        Xerte Online Toolkits<br>
        Verschillende paginatypen
      </h2>
    </section>
  `, "Text: Titelpagina");
}

const crosswordFields = [
  {
    id: "crosswordHighlightBackground",
    label: "Achtergrond gemarkeerde vakjes",
    variable: "--theme-game-crossword-highlight-background"
  }
];

function showCrosswordControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Kruiswoordpuzzel";
  }

  document.querySelector("#count").textContent =
    "Instellingen kruiswoordpuzzel";

  document.querySelector("#controls").innerHTML = `
    <details class="settings-group" open>
      <summary>Kruiswoordpuzzel</summary>

      ${crosswordFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>
          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}

    </details>
  `;
}

function showCrosswordPreview() {
  const grid = [
    "...1.......",
    "2xxx.......",
    "...x.......",
    "...x.......",
    "...x...3...",
    "..4xxxxx...",
    "...x...x...",
    ".....5xxx6x",
    ".....x.x.x.",
    ".....x.x.x.",
    ".....x...x.",
    ".........x."
  ];

  showHeaderPreview(`
    <div class="crossword-preview x_crossword_page">

      <div id="crosswordHolder">

        <div id="crossword">
          <table id="crossword-table">
            <tbody>

              ${grid.map((row, rowIndex) => `
                <tr>
                  ${row.split("").map((cell, columnIndex) => {

                    if (cell === ".") {
                      return '<td class="no-border"></td>';
                    }

                    const highlighted =
                      columnIndex === 7 &&
                      rowIndex >= 4 &&
                      rowIndex <= 9;

                    return `
                      <td class="${highlighted ? "highlighted" : ""}">
                        <div class="crossword-cell">

                          ${cell !== "x" ? `
                            <span class="crossword-number">
                              ${cell}
                            </span>
                          ` : ""}

                          <input
                            type="text"
                            class="crossword-input"
                            maxlength="1"
                            aria-label="Rij ${rowIndex + 1}, kolom ${columnIndex + 1}"
                          >

                        </div>
                      </td>
                    `;
                  }).join("")}
                </tr>
              `).join("")}

            </tbody>
          </table>
        </div>

        <div class="crossword-actions">
          <button type="button" class="ui-button">
            Controleer
          </button>
        </div>

      </div>

      <div id="clues-container">

        <section id="clues-across">
          <h3>Horizontaal</h3>

          <div class="li-clue">
            <strong>2.</strong>
            <span>
              Langwerpige vrucht, smal aan het uiteinde van
              de stengel en breder aan het andere uiteinde.
            </span>
            <span>(4)</span>
          </div>

          <div class="li-clue">
            <strong>4.</strong>
            <span>Zitten vaak met twee aan elkaar vast</span>
            <span>(6)</span>
          </div>

          <div class="li-clue">
            <strong>5.</strong>
            <span>Een langwerpige, gele en eetbare vrucht</span>
            <span>(6)</span>
          </div>
        </section>

        <section id="clues-down">
          <h3>Verticaal</h3>

          <div class="li-clue">
            <strong>1.</strong>
            <span>Daar maken ze wijn van</span>
            <span>(7)</span>
          </div>

          <div class="li-clue">
            <strong>3.</strong>
            <span>
              Een tropische vrucht met een harde schil
              en sappig geel vruchtvlees
            </span>
            <span>(6)</span>
          </div>

          <div class="li-clue">
            <strong>5.</strong>
            <span>Een hoge plant met een stam en takken van hout</span>
            <span>(4)</span>
          </div>

          <div class="li-clue">
            <strong>6.</strong>
            <span>De ... valt niet ver van de boom</span>
            <span>(5)</span>
          </div>
        </section>

      </div>

    </div>
  `, "Spelletjes: Kruiswoordpuzzel");
}

const wordsearchFields = [
  {
    group: "puzzle",
    id: "wordsearchBackground",
    label: "Achtergrond letterveld",
    variable: "--theme-game-word-search-background"
  },
  {
    group: "puzzle",
    id: "wordsearchSelectedBackground",
    label: "Achtergrond geselecteerde letter",
    variable: "--theme-game-word-search-puzzle-selected-background"
  },
  {
    group: "found",
    id: "wordsearchFoundBackground",
    label: "Achtergrond gevonden woord",
    variable: "--theme-game-word-search-puzzle-found-background"
  },
  {
    group: "found",
    id: "wordsearchFoundText",
    label: "Tekstkleur gevonden woord",
    variable: "--theme-game-word-search-puzzle-found-text"
  },
  {
    group: "found",
    id: "wordsearchWordFoundText",
    label: "Tekstkleur doorgestreept woord",
    variable: "--theme-game-word-search-words-word-found-text"
  },
  {
    group: "solved",
    id: "wordsearchSolvedBackground",
    label: "Achtergrond getoonde oplossing",
    variable: "--theme-game-word-search-puzzle-solved-background"
  },
  {
    group: "solved",
    id: "wordsearchSolvedText",
    label: "Tekstkleur getoonde oplossing",
    variable: "--theme-game-word-search-puzzle-solved-text"
  },
  {
    group: "complete",
    id: "wordsearchCompleteBackground",
    label: "Achtergrond voltooide puzzel",
    variable: "--theme-game-word-search-puzzle-complete-background"
  },
  {
    group: "complete",
    id: "wordsearchHighlightBackground",
    label: "Achtergrond gemarkeerde letters",
    variable: "--theme-game-word-search-puzzle-highlight-background"
  }
];

function showWordsearchControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Woordzoeker";
  }

  document.querySelector("#count").textContent =
    "Instellingen woordzoeker";

  const groups = [
    { key: "puzzle", title: "Letterveld" },
    { key: "found", title: "Gevonden woorden" },
  ];

  document.querySelector("#controls").innerHTML =
    groups.map(group => `
      <details class="settings-group">
        <summary>${group.title}</summary>

        ${wordsearchFields
          .filter(field => field.group === group.key)
          .map(field => `
            <div class="row">
              <label for="${field.id}">${field.label}</label>

              <div class="name">${field.variable}</div>

              <div class="entry">
                <input id="${field.id}" type="color" disabled>
              </div>
            </div>
          `).join("")}

      </details>
    `).join("");
}

function showWordsearchPreview() {
  const grid = [
    "BAFFJLFPFLK",
    "OMCTAEBLJGG",
    "GSWDTILBURG",
    "ITCGVBVURON",
    "KEUTRECHTNV",
    "LRNEVOHDNIE",
    "RDDPPSPAUNL",
    "MADRETTORGY",
    "JMDOVTUGOEG",
    "LEEUWARDENV",
    "MAASTRICHTY"
  ];

  const words = [
    "Amsterdam",
    "Breda",
    "Eindhoven",
    "Groningen",
    "Leeuwarden",
    "Maastricht",
    "Rotterdam",
    "Tilburg",
    "Utrecht"
  ];

  showHeaderPreview(`
    <div class="wordsearch-preview x_wordsearch_page">

      <div class="wordsearch-description">
        <p>
          Maak een woorden zoek interactiviteit met een lijst
          met woorden.
        </p>

        <p>
          De deelnemer zoekt de woorden op in een vierkant
          veld met letters.
        </p>

        <p>
          De woorden kunnen horizontaal, verticaal,
          diagonaal gevonden worden.
        </p>
      </div>

      <div id="puzzleHolder" class="panel">

        <div class="wordsearch-content">

          <div id="puzzle">
            ${grid.map((row, rowIndex) =>
              row.split("").map((letter, columnIndex) => {

                let state = "";

                // Geselecteerde letter B
                if (rowIndex === 3 && columnIndex === 5) {
                  state = "selected";
                }

                // Gevonden woord Leeuwarden
                if (rowIndex === 9 && columnIndex < 10) {
                  state = "found";
                }

                return `
                  <span class="puzzleSquare ${state}">
                    ${letter}
                  </span>
                `;
              }).join("")
            ).join("")}
          </div>

          <div id="words">
            <ul>
              ${words.map(word => `
                <li class="${word === "Leeuwarden"
                  ? "wordFound"
                  : ""}">
                  ${word}
                </li>
              `).join("")}
            </ul>
          </div>

        </div>

        <div id="btnHolder">
          <button type="button" class="ui-button">
            Nog een keer
          </button>
        </div>

      </div>

      <div id="x_pageTimer">
        Helaas de tijd is op ;)
      </div>

    </div>
  `, "Spelletjes: Woordzoeker");
}

const hangmanFields = [
  {
    id: "hangmanColor",
    label: "Kleur afbeelding",
    variable: "--theme-game-hangman-color"
  }
];

function showHangmanControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Galgje";
  }

  document.querySelector("#count").textContent =
    "Instellingen galgje";

  document.querySelector("#controls").innerHTML = `
    <details class="settings-group" open>
      <summary>Galgje</summary>

      ${hangmanFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>

          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}

    </details>
  `;
}

function showHangmanPreview() {
  const words = ["blended", "leren"];

  showHeaderPreview(`
    <div class="hangman-preview x_hangman_page">

      <div id="textHolder" class="splitScreen_A">
        <p>
          De spelletjespagina's kunnen worden gebruikt om
          eenvoudige, speelse interactiviteiten aan jouw
          projecten toe te voegen. Je kunt ze bijvoorbeeld
          gebruiken bij het testen van de woordenschat
          van de deelnemers.
        </p>

        <p>
          Dit voorbeeld gebruikt woorden en zinnen die
          verband houden met online leren. Gebruik je
          toetsenbord om letters te raden.
        </p>
      </div>

      <div id="infoHolder" class="splitScreen_B">

        <div class="panel panelContent centerAlign">

          <div id="game">

            <div id="clue">
              ${words.map(word => `
                <div class="subWord">
                  ${word.split("").map(letter => `
                    <span class="dash">${letter}</span>
                  `).join("")}
                </div>
              `).join("")}
            </div>

            <div
              id="img"
              role="img"
              aria-label="Galgje"
            ></div>

            <div id="letters">
              k a s g j u i h y 6
            </div>

          </div>

          <div id="footerInfo">

            <button
              id="nextBtn"
              type="button"
              class="ui-button"
            >
              Volgende
            </button>

            <div id="qCount">
              Oefening 2 van 5
            </div>

          </div>

        </div>

      </div>

    </div>
  `, "Spelletjes: Galgje");
}

const memoryFields = [
  {
    id: "memoryBackground",
    label: "Achtergrondkleur kaart",
    variable: "--theme-game-memory-background"
  },
  {
    id: "memoryPattern",
    label: "Patroonkleur",
    variable: "--theme-game-memory-pattern"
  },
  {
    id: "memoryBorder",
    label: "Randkleur en schaduw",
    variable: "--theme-game-memory-border"
  }
];

function showMemoryControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Memory";
  }

  document.querySelector("#count").textContent =
    "Instellingen Memory";

  document.querySelector("#controls").innerHTML = `
    <details class="settings-group" open>
      <summary>Memory</summary>

      ${memoryFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>

          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}

    </details>
  `;
}

async function createMemorySvg(previewDocument) {
  // Laad de originele SVG.
  const response = await fetch("./thema/card_back.svg");

  if (!response.ok) {
    throw new Error("De Memory-afbeelding kan niet worden geladen.");
  }

  const svgText = await response.text();

  // Lees de CSS-variabelen uit de preview.
  const styles = preview.contentWindow.getComputedStyle(
    previewDocument.documentElement
  );

  const backgroundColor = styles
    .getPropertyValue("--theme-game-memory-background")
    .trim();

  const patternColor = styles
    .getPropertyValue("--theme-game-memory-pattern")
    .trim();

  // Zet de SVG-tekst om naar bewerkbare SVG-elementen.
  const parser = new DOMParser();

  const svgDocument = parser.parseFromString(
    svgText,
    "image/svg+xml"
  );

  // Pas de achtergrondkleur aan.
  svgDocument.getElementById("rect4876").style.fill =
    backgroundColor;

  // Pas de patroonkleur aan.
  svgDocument.getElementById("g10644").style.fill =
    patternColor;

  // Zet de aangepaste SVG terug naar tekst.
  const updatedSvg = new XMLSerializer()
    .serializeToString(svgDocument);

      return updatedSvg;
}

// Toon de aangepaste SVG in de preview.
async function updateMemoryImage(previewDocument) {
  const updatedSvg = await createMemorySvg(previewDocument);

  const imageUrl =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(updatedSvg);

  // Toon de aangepaste afbeelding op alle gesloten kaarten.
  const cards = previewDocument.querySelectorAll(
    ".memory-preview #cardTopHolder .card:not(.revealed)"
  );

  cards.forEach(card => {
    card.style.setProperty(
      "background-image",
      `url("${imageUrl}")`,
      "important"
    );
  });
}

function showMemoryPreview() {
  showHeaderPreview(`
    <div class="memory-preview x_memory_page">

      <div id="pageContents">

        <div id="textHolder">
          <p>
            In dit eenvoudige spel kun je kaarten combineren.
          </p>

          <p>
            In dit voorbeeld zie je op de ene kaart een afbeelding
            en op de andere een bijpassende tekst.
          </p>
        </div>

        <div id="cardHolder">

          <div id="cardTopHolder">

            ${Array.from({ length: 12 }, (_, index) => `
              <div class="card ${index === 4 ? "revealed" : ""}">

                ${index === 4 ? `
                  <img
                    src="./assets/games/accordion.jpg"
                    alt="Accordeon"
                  >
                ` : ""}

              </div>
            `).join("")}

          </div>

        </div>

      </div>

    </div>
  `, "Spelletjes: Memory");
}

// Timer
const timerFields = [
  {
    id: "timerBackground",
    label: "Achtergrondkleur",
    variable: "--theme-timer-background"
  }
];

// Bronnen
const resourceFields = [
  {
    id: "resourcesIcon",
    label: "Icoonkleur",
    variable: "--theme-resources-button-icon"
  },
  {
    id: "resourcesBadgeBackground",
    label: "Achtergrondkleur teller",
    variable: "--theme-resources-badge-background"
  },
  {
    id: "resourcesBadgeText",
    label: "Tekstkleur teller",
    variable: "--theme-resources-badge-text"
  },
  {
    id: "resourcesBadgeHoverBackground",
    label: "Achtergrondkleur teller bij aanwijzen",
    variable: "--theme-resources-badge-hover-background"
  },
  {
    id: "resourcesBadgeHoverText",
    label: "Tekstkleur teller bij aanwijzen",
    variable: "--theme-resources-badge-hover-text"
  }
];

// Linkjes
const linkFields = [
  {
    id: "linkColor",
    label: "Linkkleur",
    variable: "--theme-link"
  },
  {
    id: "linkHover",
    label: "Linkkleur bij aanwijzen",
    variable: "--theme-link-hover"
  },
  {
    id: "linkVisited",
    label: "Bezochte linkkleur",
    variable: "--theme-link-visited"
  }
];

function showResourcesControls() {
  const selection = document.querySelector("#selection");

  if (selection) {
    selection.textContent = "Timer, bronnen en linkjes";
  }

  document.querySelector("#count").textContent =
    "Instellingen timer, bronnen en linkjes";

  function createFields(fields) {
    return fields.map(field => `
      <div class="row">
        <label for="${field.id}">${field.label}</label>

        <div class="name">${field.variable}</div>

        <div class="entry">
          <input id="${field.id}" type="color" disabled>
        </div>
      </div>
    `).join("");
  }

  document.querySelector("#controls").innerHTML = `
    <details class="settings-group" open>
      <summary>Timer</summary>

      ${createFields(timerFields)}

    </details>

    <details class="settings-group">
      <summary>Bronnen</summary>

      ${createFields(resourceFields)}

    </details>

    <details class="settings-group">
      <summary>Linkjes</summary>

      ${createFields(linkFields)}

    </details>
  `;
}

function showResourcesPreview() {
  const categories = [
    { image: "text_thumb.jpg", title: "Tekst pagina's" },
    { image: "media_thumb.jpg", title: "Media pagina's" },
    { image: "navigators_thumb.jpg", title: "Navigator pagina's" },
    { image: "connectors_thumb.jpg", title: "Connector pagina's" },
    { image: "charts_thumb.jpg", title: "Grafieken pagina's" },
    { image: "interactivity.jpg", title: "Interactiviteit pagina's" },
    { image: "games.jpg", title: "Spelletjes pagina's" },
    { image: "miscellaneous.jpg", title: "Overige pagina's" }
  ];

  showHeaderPreview(`
    <div class="resources-preview">

      <div id="textHolder">
        <p>
          De paginatypen die beschikbaar zijn in het Xerte Online
          Toolkit template zijn onderverdeeld in negen afzonderlijke
          categorieën. Hieronder kun je meer vinden over deze
          verschillende categorieën. Totdat je bekend bent met alle
          verschillende paginatypen, moet je waarschijnlijk in een
          lineaire volgorde (pagina voor pagina) door de secties en
          pagina's in dit demoproject navigeren. Dat doe je met de
          pijltjes rechts onder aan deze pagina. Wanneer je deze demo
          opnieuw bekijkt, kun je ook rechtsonder de inhoud-knop
          gebruiken om rechtstreeks naar de specifieke sectie of
          pagina te gaan waarnaar je op zoek bent.
        </p>
      </div>

      <div class="resources-grid">

        ${categories.map((category, index) => `
          <div class="resource-card">

            <img
              src="./assets/categories/${category.image}"
              alt="${category.title}"
            >

            <div class="resource-link">
              <a href="#category-${index}">
                ${category.title}
                <span
                  class="fas fa-arrow-circle-right"
                  aria-hidden="true"
                ></span>
              </a>
            </div>

          </div>
        `).join("")}

      </div>

      <button
        id="x_pageResourcesBtn"
        class="ui-button-icon-only"
        type="button"
        aria-label="Bronnen"
      >
        <span class="fas fa-folder-open"></span>
        <span class="resourceNumber">1</span>
      </button>

      <div id="x_pageTimer">
        Beschikbare tijd: 55 seconden
      </div>

    </div>
  `, "Categorieën van pagina types");
}

function showSelectedComponent() {
  const selectedComponent = componentSelect.value;

  if (selectedComponent === "navigation") {
    showHeaderPreview();
    showHeaderControls();
  } else if (selectedComponent === "panels") {
    showPanelsPreview();
    showPanelControls();
  } else if (selectedComponent === "buttons") {
    showButtonsPreview();
    showButtonsControls();
    } else if (selectedComponent === "tables") {
    showTablesPreview();
    showTablesControls();
    } else if (selectedComponent === "images") {
    showImagesPreview();
    showImagesControls();
  }
   else if (selectedComponent === "glossary") {
  showGlossaryPreview();
  showGlossaryControls();
  }
  else if (selectedComponent === "dialog") {
    showDialogPreview();
    showDialogControls();
}
else if (selectedComponent === "sidebar") {
  showSidebarPreview();
  showSidebarControls();
}
else if (selectedComponent === "crossword") {
  showCrosswordPreview();
  showCrosswordControls();
}
else if (selectedComponent === "wordsearch") {
  showWordsearchPreview();
  showWordsearchControls();
}
else if (selectedComponent === "hangman") {
  showHangmanPreview();
  showHangmanControls();
}
else if (selectedComponent === "memory") {
  showMemoryPreview();
  showMemoryControls();
}
else if (selectedComponent === "resources") {
  showResourcesPreview();
  showResourcesControls();
}
else if (selectedComponent === "buttonNavigator") {
  showButtonNavigatorPreview();
  showButtonNavigatorControls();
}
}

const buttonNavigatorFields = [
  {
    id: "buttonNavigatorBackground",
    label: "Achtergrondkleur",
    variable: "--theme-button-navigator-background"
  },
  {
    id: "buttonNavigatorText",
    label: "Tekstkleur",
    variable: "--theme-button-navigator-text"
  },
  {
    id: "buttonNavigatorSelectedBackground",
    label: "Geselecteerde achtergrondkleur",
    variable: "--theme-button-navigator-background-selected"
  },
  {
    id: "buttonNavigatorSelectedText",
    label: "Geselecteerde tekstkleur",
    variable: "--theme-button-navigator-text-selected"
  },
  {
    id: "buttonNavigatorHoverBackground",
    label: "Hover achtergrondkleur",
    variable: "--theme-button-navigator-background-hover"
  },
  {
    id: "buttonNavigatorHoverText",
    label: "Hover tekstkleur",
    variable: "--theme-button-navigator-text-hover"
  }
];

function showButtonNavigatorControls() {
  document.querySelector("#selection").textContent =
    "Knop navigator";

  document.querySelector("#count").textContent =
    "Instellingen knop navigator";

  document.querySelector("#controls").innerHTML = `
    <details class="settings-group" open>
      <summary>Knop navigator</summary>

      ${buttonNavigatorFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>

          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}

    </details>
  `;
}



const navigatorFields = [
  {
    id: "navigatorBackground",
    label: "Achtergrondkleur",
    variable: "--theme-navigator-background"
  },
  {
    id: "navigatorText",
    label: "Tekstkleur",
    variable: "--theme-navigator-text"
  },
  {
    id: "navigatorSelectedBackground",
    label: "Achtergrond geselecteerde knop",
    variable: "--theme-navigator-active-background"
  },
  {
    id: "navigatorSelectedText",
    label: "Tekst geselecteerde knop",
    variable: "--theme-navigator-active-text"
  },
  {
    id: "navigatorHoverBackground",
    label: "Achtergrond bij aanwijzen",
    variable: "--theme-navigator-hover-background"
  },
  {
  id: "navigatorHoverText",
  label: "Tekst bij aanwijzen",
  variable: "--theme-navigator-hover-text"
},
{
  id: "navigatorBottomBorder",
  label: "Rand onder tabbladen",
  variable: "--theme-tab-navigator-tab-holder-border-bottom"
}
];

function showPanelControls() {
  const selection = document.querySelector("#selection");
  const controls = document.querySelector("#controls");
  const count = document.querySelector("#count");

  if (selection) {
    selection.textContent = "Navigatoren en panelen";
  }

  count.textContent = "Paneelinstellingen";

  controls.innerHTML = `
    <details class="settings-group" data-part="panels" open>
      <summary>Paneel</summary>


      <div class="row">
        <label for="panelBackground">Achtergrondkleur</label>
        <div class="name">--theme-panel-background</div>

        <div class="entry">
          <input id="panelBackground" type="color" disabled>
        </div>
      </div>

      <div class="row">
        <label for="panelText">Tekstkleur</label>
        <div class="name">--theme-panel-text</div>

        <div class="entry">
          <input id="panelText" type="color" disabled>
        </div>
      </div>

      <div class="row">
        <label for="panelBorder">Randkleur</label>
        <div class="name">--theme-panel-border</div>

        <div class="entry">
          <input id="panelBorder" type="color" disabled>
        </div>
      </div>
    </details>
  `;

    controls.insertAdjacentHTML("beforeend", `
    <details class="settings-group" data-part="navigatorButtons">
      <summary>Navigatorknoppen</summary>

      <p>
        Selector:
        <code>.x_nav_page #pageContents.button button</code>
      </p>

      ${navigatorFields.map(field => `
        <div class="row">
          <label for="${field.id}">${field.label}</label>
          <div class="name">${field.variable}</div>

          <div class="entry">
            <input id="${field.id}" type="color" disabled>
          </div>
        </div>
      `).join("")}
    </details>
  `);

  count.textContent = "Paneel en navigatorknoppen";
}

componentSelect.addEventListener("change", showSelectedComponent);

function showHeaderControls() {
  const selection = document.querySelector("#selection");
  const controls = document.querySelector("#controls");
  const count = document.querySelector("#count");

  selection.textContent = "Welkom / navigatie";
  count.textContent = "Header, footer en footerknoppen en voortgang";

  controls.innerHTML = `
    <details class="settings-group" data-part="header" open>
      <summary>Header</summary>


      <div class="row">
        <label for="headerBackground">Achtergrondkleur</label>

        <div class="name">--theme-header-background</div>

        <div class="entry">
          <input id="headerBackground" type="color" disabled>
        </div>
      </div>

      <div class="row">
        <label for="headerText">Tekstkleur</label>

        <div class="name">--theme-header-text</div>

        <div class="entry">
          <input id="headerText" type="color" disabled>
        </div>
      </div>
    </details>

    <details class="settings-group" data-part="footer">
  <summary>Footer</summary>


  <div class="row">
    <label for="footerBackground">Achtergrondkleur</label>
    <div class="name">--theme-footer-background</div>

    <div class="entry">
      <input id="footerBackground" type="color" disabled>
    </div>
  </div>

  <div class="row">
    <label for="footerText">Tekstkleur</label>
    <div class="name">--theme-footer-text</div>

    <div class="entry">
      <input id="footerText" type="color" disabled>
    </div>
  </div>
</details>

    <details class="settings-group" data-part="footerButtons">
  <summary>Icon knoppen</summary>


  <div class="row">
    <label for="footerButtonColor">Icoonkleur</label>
    <div class="name">--theme-ui-button-background</div>

    <div class="entry">
      <input id="footerButtonColor" type="color" disabled>
    </div>
  </div>

  <div class="row">
    <label for="footerButtonHover">Icoonkleur bij aanwijzen</label>
    <div class="name">--theme-ui-button-hover-background</div>

    <div class="entry">
      <input id="footerButtonHover" type="color" disabled>
    </div>
  </div>

  <div class="row">
    <label for="footerButtonActive">Icoonkleur bij indrukken</label>
    <div class="name">--theme-ui-button-active-state-color</div>

    <div class="entry">
      <input id="footerButtonActive" type="color" disabled>
    </div>
  </div>
</details>

<details class="settings-group" data-part="progress">
  <summary>Voortgangsbalk</summary>

  <p>
    Selectors:
    <code>#x_footerProgress .pbContainer</code>
    en <code>#x_footerProgress .pbBar</code>
  </p>

  <div class="row">
    <label for="progressBackground">Achtergrondkleur</label>
    <div class="name">--theme-footer-progress-bar-background</div>

    <div class="entry">
      <input id="progressBackground" type="color" disabled>
    </div>
  </div>

  <div class="row">
    <label for="progressComplete">Kleur gevuld gedeelte</label>
    <div class="name">--theme-progress-bar-complete</div>

    <div class="entry">
      <input id="progressComplete" type="color" disabled>
    </div>
  </div>
</details>
  `;
}

// function selectPreviewPart(part, element) {
//   const previewDocument = preview.contentDocument;

//   if (!previewDocument) {
//     return;
//   }

//   // Verwijder de vorige markering in het voorbeeld.
//   previewDocument.querySelectorAll(".preview-selected").forEach(item => {
//     item.classList.remove("preview-selected");
//   });

//   // Markeer het aangeklikte onderdeel.
//   element.classList.add("preview-selected");

//   // Zoek de bijbehorende instellingengroep rechts.
//   const groups = document.querySelectorAll(
//     "#controls .settings-group"
//   );

//   for (const group of groups) {
//     if (group.dataset.part === part) {
//       group.open = true;
//       break;
//     }
//   }
// }

function rgbToHex(rgbColor) {
  const channels = rgbColor.match(/\d+/g).slice(0, 3);

  return "#" + channels
    .map(channel => {
      return Number(channel).toString(16).padStart(2, "0");
    })
    .join("");
}

function loadPanelControls(previewDocument) {
  const panel = previewDocument.querySelector("#navHolder.panel");

  if (!panel) {
    return;
  }

  const panelStyle =
    preview.contentWindow.getComputedStyle(panel);

  const fields = [
    {
      id: "#panelBackground",
      variable: "--theme-panel-background",
      property: "backgroundColor"
    },
    {
      id: "#panelText",
      variable: "--theme-panel-text",
      property: "color"
    },
    {
      id: "#panelBorder",
      variable: "--theme-panel-border",
      property: "borderTopColor"
    }
  ];

  for (const field of fields) {
    const input = document.querySelector(field.id);

    if (!input) {
      continue;
    }

    originalColors.set(
      field.variable,
      rgbToHex(panelStyle[field.property])
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }
}

function loadButtonNavigatorControls(previewDocument) {
  const root = previewDocument.documentElement;

  const probe = previewDocument.createElement("span");
  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of buttonNavigatorFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    const variableValue = preview.contentWindow
      .getComputedStyle(root)
      .getPropertyValue(field.variable)
      .trim();

    if (!variableValue) {
      console.warn("CSS variable not found:", field.variable);
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor = preview.contentWindow
      .getComputedStyle(probe).color;

    const originalColor = rgbToHex(computedColor);

    originalColors.set(field.variable, originalColor);

    input.value =
      changes.get(field.variable) ?? originalColor;

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function initButtonNavigator(previewDocument) {
  const buttons = previewDocument.querySelectorAll(
    "[data-nav-button]"
  );

  const pages = previewDocument.querySelectorAll(
    "[data-nav-page]"
  );

  buttons.forEach(button => {
    button.addEventListener("click", () => {

      buttons.forEach(item => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");

      pages.forEach(page => {
        page.hidden =
          page.dataset.navPage !== button.dataset.navButton;
      });

    });
  });
}

function loadNavigatorControls(previewDocument) {
  // Een onzichtbaar element laat de browser ook var()-verwijzingen
  // omzetten naar een concrete kleur.
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of navigatorFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadButtonsControls(previewDocument) {
  // Laat de browser variabelen en hun verwijzingen uitlezen.
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of buttonLabelFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadTablesControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of tableFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadImagesControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of imageFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    // Deze variabele bevat een volledige rand: dikte, stijl en kleur.
if (field.type === "border") {
  probe.style.border = `var(${field.variable})`;

  const borderStyle =
    preview.contentWindow.getComputedStyle(probe);

  const borderWidth = borderStyle.borderTopWidth;
  const borderType = borderStyle.borderTopStyle;
  const originalColor = rgbToHex(borderStyle.borderTopColor);

  originalColors.set(field.variable, originalColor);

  // Toon een eventuele nog niet opgeslagen kleur.
  if (changes.has(field.variable)) {
    probe.style.border = changes.get(field.variable);
  }

  input.value = rgbToHex(
    preview.contentWindow.getComputedStyle(probe).borderTopColor
  );

  input.disabled = false;

  input.addEventListener("input", () => {
    const color = input.value;
    const root = previewDocument.documentElement;

    if (color.toLowerCase() === originalColor.toLowerCase()) {
      changes.delete(field.variable);
      root.style.removeProperty(field.variable);
    } else {
      const border = `${borderWidth} ${borderType} ${color}`;

      changes.set(field.variable, border);
      root.style.setProperty(field.variable, border);
    }

    updateSaveButton();

    status.textContent = changes.size > 0
      ? "Wijzigingen nog niet opgeslagen."
      : "Geen wijzigingen.";
  });

  probe.style.removeProperty("border");
  continue;
}

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadGlossaryControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of glossaryFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadDialogControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of dialogFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadSidebarControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of sidebarFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadCrosswordControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of crosswordFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadWordsearchControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of wordsearchFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadHangmanControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of hangmanFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

function loadMemoryControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  for (const field of memoryFields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);

      // Werk de SVG bij wanneer een kaartkleur verandert.
      if (field.variable !== "--theme-game-memory-border") {
        updateMemoryImage(previewDocument).catch(console.error);
      }
    });
  }

  probe.remove();
}

function loadResourcesControls(previewDocument) {
  const probe = previewDocument.createElement("span");

  probe.style.position = "absolute";
  probe.style.visibility = "hidden";

  previewDocument.body.appendChild(probe);

  // Combineer de drie groepen.
  const fields = [
    ...timerFields,
    ...resourceFields,
    ...linkFields
  ];

  for (const field of fields) {
    const input = document.getElementById(field.id);

    if (!input) {
      continue;
    }

    probe.style.color = `var(${field.variable})`;

    const computedColor =
      preview.contentWindow.getComputedStyle(probe).color;

    originalColors.set(
      field.variable,
      rgbToHex(computedColor)
    );

    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

  probe.remove();
}

preview.addEventListener("load", () => {
  const previewDocument = preview.contentDocument;

  if (!previewDocument) {
    return;
  }

  // Het geopende variabelenbestand geldt voor iedere preview.
  if (originalCssText !== null) {
    const openedStyles = previewDocument.createElement("style");

    openedStyles.id = "openedThemeVariables";
    openedStyles.textContent = originalCssText;

    previewDocument.head.appendChild(openedStyles);
  }

  // Sluit alleen de instellingen van de panelenpagina aan.
  if (componentSelect.value === "panels") {
    loadPanelControls(previewDocument);
    loadNavigatorControls(previewDocument);

    // Behoud ook eerdere wijzigingen aan header en footer.
    for (const [name, value] of changes) {
      previewDocument.documentElement.style.setProperty(name, value);
    }

    return;
  }

  if (componentSelect.value === "buttonNavigator") {
  loadButtonNavigatorControls(previewDocument);
  initButtonNavigator(previewDocument);

  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}

if (componentSelect.value === "buttons") {
  loadButtonsControls(previewDocument);

  // Toggle the selected state when clicking the label.
  const label = previewDocument.querySelector("#labelHolder .label");

  if (label) {
    label.addEventListener("click", () => {
      label.classList.toggle("selected");
    });
  }

  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}

 if (componentSelect.value === "tables") {
  loadTablesControls(previewDocument);

  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}

if (componentSelect.value === "images") {
  loadImagesControls(previewDocument);

  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}

if (componentSelect.value === "glossary") {
  loadGlossaryControls(previewDocument);
  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}


if (componentSelect.value === "dialog") {
  loadDialogControls(previewDocument);
  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}

if (componentSelect.value === "sidebar") {
  const mainHolder =
    previewDocument.querySelector("#x_mainHolder");

  const sidebar =
    previewDocument.querySelector("#x_sideBar");

  const toggleButton =
    previewDocument.querySelector("#x_sideBarToggleBtn");

  previewDocument.body.classList.add("sidebar-preview");

  mainHolder.before(sidebar, toggleButton);

  loadSidebarControls(previewDocument);

  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}

if (componentSelect.value === "crossword") {
  loadCrosswordControls(previewDocument);
  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}

if (componentSelect.value === "wordsearch") {
    loadWordsearchControls(previewDocument);
  const timer =
    previewDocument.querySelector("#x_pageTimer");

  const footer =
    previewDocument.querySelector("#x_footerBlock");

  // Plaats de tijdmelding direct boven de footer.
  if (timer && footer) {
    footer.before(timer);
  }

  // Behoud bestaande kleurwijzigingen.
  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}

if (componentSelect.value === "hangman") {
  loadHangmanControls(previewDocument);

  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  return;
}
if (componentSelect.value === "memory") {
  loadMemoryControls(previewDocument);

  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
  }

  updateMemoryImage(previewDocument).catch(console.error);

  return;
}

if (componentSelect.value === "resources") {
    loadResourcesControls(previewDocument);

  const main =
    previewDocument.querySelector("#x_mainHolder");

  const header =
    previewDocument.querySelector("#x_headerBlock");

  const footer =
    previewDocument.querySelector("#x_footerBlock");

  const resourcesButton =
    previewDocument.querySelector("#x_pageResourcesBtn");

  const timer =
    previewDocument.querySelector("#x_pageTimer");

  main.classList.add("resources-page");

  // Plaats de bronnenknop rechtsboven in de header.
  if (header && resourcesButton) {
    header.classList.add("resources-header");
    header.appendChild(resourcesButton);
  }

  // Plaats de timer boven de footer.
  if (timer && footer) {
    footer.before(timer);
  }

  // Bezochte linkjes simuleren.
  const links = previewDocument.querySelectorAll(
    ".resources-preview .resource-link a"
  );

  links.forEach((link, index) => {
    if (index !== 0) {
      link.classList.add("visited");
    }

    link.addEventListener("click", event => {
      event.preventDefault();
      link.classList.add("visited");
    });
  });

  // Behoud eerdere kleurwijzigingen.
  for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(
      name,
      value
    );
  }

  return;
}




  // De bestaande bediening hieronder hoort bij Welkom.
  const header = previewDocument.querySelector("#x_headerBlock");
  const headerBackground = document.querySelector("#headerBackground");
  const headerText = document.querySelector("#headerText");

  if (!header || !headerBackground || !headerText) {
    return;
  }


  const headerStyle =
    preview.contentWindow.getComputedStyle(header);

    	originalColors.set(
    "--theme-header-background",
    rgbToHex(headerStyle.backgroundColor)
    );

    	originalColors.set(
    "--theme-header-text",
    rgbToHex(headerStyle.color)
    );

      const footer = previewDocument.querySelector("#x_footerBlock");
  const footerBackground = document.querySelector("#footerBackground");
  const footerText = document.querySelector("#footerText");

  if (footer && footerBackground && footerText) {
    const footerStyle =
      preview.contentWindow.getComputedStyle(footer);

    // Lees de oorspronkelijke kleuren uit het voorbeeld.
    originalColors.set(
      "--theme-footer-background",
      rgbToHex(footerStyle.backgroundColor)
    );

    originalColors.set(
      "--theme-footer-text",
      rgbToHex(footerStyle.color)
    );

    // Vul de kleurvelden.
    footerBackground.value =
      changes.get("--theme-footer-background") ??
      originalColors.get("--theme-footer-background");

    footerText.value =
      changes.get("--theme-footer-text") ??
      originalColors.get("--theme-footer-text");

    footerBackground.disabled = false;
    footerText.disabled = false;

    // Verwerk wijzigingen met dezelfde algemene functie.
    footerBackground.addEventListener("input", () => {
      updateThemeColor(
        "--theme-footer-background",
        footerBackground.value
      );
    });

    footerText.addEventListener("input", () => {
      updateThemeColor(
        "--theme-footer-text",
        footerText.value
      );
    });
  }

    const footerButtonFields = [
    {
      id: "#footerButtonColor",
      variable: "--theme-ui-button-background",
      state: ""
    },
    {
      id: "#footerButtonHover",
      variable: "--theme-ui-button-hover-background",
      state: "ui-state-hover"
    },
    {
      id: "#footerButtonActive",
      variable: "--theme-ui-button-active-state-color",
      state: "ui-state-active"
    }
  ];

  if (footer) {
    for (const field of footerButtonFields) {
      const input = document.querySelector(field.id);

      if (!input) {
        continue;
      }

      // Maak tijdelijk een onzichtbare knop om de kleur
      // van deze toestand uit jouw CSS te lezen.
      const probe = previewDocument.createElement("button");

      probe.type = "button";
      probe.className = field.state;
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      probe.tabIndex = -1;

      footer.appendChild(probe);

      const buttonStyle =
        preview.contentWindow.getComputedStyle(probe);

      const originalColor = rgbToHex(buttonStyle.color);

      probe.remove();

      originalColors.set(field.variable, originalColor);

      input.value =
        changes.get(field.variable) ??
        originalColors.get(field.variable);

      input.disabled = false;

      input.addEventListener("input", () => {
        updateThemeColor(field.variable, input.value);
      });
    }
  }

    const progressFields = [
    {
      id: "#progressBackground",
      variable: "--theme-footer-progress-bar-background",
      selector: "#x_footerProgress .pbContainer"
    },
    {
      id: "#progressComplete",
      variable: "--theme-progress-bar-complete",
      selector: "#x_footerProgress .pbBar"
    }
  ];

  for (const field of progressFields) {
    const input = document.querySelector(field.id);
    const element = previewDocument.querySelector(field.selector);

    if (!input || !element) {
      continue;
    }

    // Lees de oorspronkelijke achtergrondkleur uit het voorbeeld.
    const elementStyle =
      preview.contentWindow.getComputedStyle(element);

    originalColors.set(
      field.variable,
      rgbToHex(elementStyle.backgroundColor)
    );

    // Toon een eerdere wijziging of de oorspronkelijke kleur.
    input.value =
      changes.get(field.variable) ??
      originalColors.get(field.variable);

    input.disabled = false;

    // Werk het voorbeeld en de opslagstatus direct bij.
    input.addEventListener("input", () => {
      updateThemeColor(field.variable, input.value);
    });
  }

    // Zet eerder gekozen kleuren terug als het voorbeeld opnieuw laadt.
    for (const [name, value] of changes) {
    previewDocument.documentElement.style.setProperty(name, value);
    }

      headerBackground.value =
    changes.get("--theme-header-background") ??
   	originalColors.get("--theme-header-background");

  headerText.value =
    changes.get("--theme-header-text") ??
    originalColors.get("--theme-header-text");

  // Activeer de kleurvelden nadat hun waarden zijn geladen.
  headerBackground.disabled = false;
  headerText.disabled = false;

  headerBackground.addEventListener("input", () => {
    	updateThemeColor(
      "--theme-header-background",
      headerBackground.value
    );
  });

  headerText.addEventListener("input", () => {
    	updateThemeColor(
      "--theme-header-text",
      headerText.value
    );
  });

  // // Bepaal welk onderdeel in het voorbeeld wordt aangeklikt.
  // previewDocument.addEventListener("click", event => {
  //   const target = event.target;

  //   // Controleer eerst de knop, omdat die binnen de footer staat.
  //   const footerButton = target.closest("#x_footerBlock button");

  //   if (footerButton) {
  //     selectPreviewPart("footerButtons", footerButton);
  //     return;
  //   }

  //   const footer = target.closest("#x_footerBlock");

  //   if (footer) {
  //     selectPreviewPart("footer", footer);
  //     return;
  //   }

  //   const selectedHeader = target.closest("#x_headerBlock");

  //   if (selectedHeader) {
  //     selectPreviewPart("header", selectedHeader);
  //   }
  // });

  // // Selecteer de header wanneer het voorbeeld geladen is.
  // selectPreviewPart("header", header);
});
const resetButton = document.querySelector("#reset");

resetButton.addEventListener("click", () => {
  const previewDocument = preview.contentDocument;

  if (!previewDocument) {
    return;
  }

  // Verwijder de tijdelijke wijzigingen uit het voorbeeld.
  for (const name of changes.keys()) {
    previewDocument.documentElement.style.removeProperty(name);
  }

  changes.clear();
  updateSaveButton();

  // Zet ook de kleurvelden terug.
  const fields = [
    ...buttonNavigatorFields.map(field => [
  `#${field.id}`,
  field.variable
]),
      ...timerFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),

  ...resourceFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),

  ...linkFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...memoryFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...hangmanFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...wordsearchFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...crosswordFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...sidebarFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...dialogFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...glossaryFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...imageFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
      ...tableFields.map(field => [
    `#${field.id}`,
    field.variable
  ]),
    ...buttonLabelFields.map(field => [
  `#${field.id}`,
  field.variable
    ]),
  ["#headerBackground", "--theme-header-background"],
  ["#headerText", "--theme-header-text"],
  ["#footerBackground", "--theme-footer-background"],
  ["#footerText", "--theme-footer-text"],
  ["#footerButtonColor", "--theme-ui-button-background"],
  ["#footerButtonHover", "--theme-ui-button-hover-background"],
  ["#footerButtonActive", "--theme-ui-button-active-state-color"],
  ["#progressBackground", "--theme-footer-progress-bar-background"],
  ["#progressComplete", "--theme-progress-bar-complete"],
  ["#panelBackground", "--theme-panel-background"],
  ["#panelText", "--theme-panel-text"],
  ["#panelBorder", "--theme-panel-border"],
  ["#navigatorBackground", "--theme-navigator-background"],
  ["#navigatorText", "--theme-navigator-text"],
  ["#navigatorSelectedBackground", "--theme-navigator-active-background"],
  ["#navigatorSelectedText", "--theme-navigator-active-text"],
  ["#navigatorHoverBackground", "--theme-navigator-hover-background"],
  ["#navigatorHoverText", "--theme-navigator-hover-text"],
  ["#navigatorBottomBorder", "--theme-tab-navigator-tab-holder-border-bottom"],
];

  for (const [selector, name] of fields) {
    const field = document.querySelector(selector);
    const originalColor = 	originalColors.get(name);

    if (field && originalColor) {
      field.value = originalColor;
    }
  }

  if (componentSelect.value === "memory") {
  updateMemoryImage(previewDocument).catch(console.error);
}

  status.textContent = "Oorspronkelijke kleuren hersteld.";
});

const openButton = document.querySelector("#open");

openButton.addEventListener("click", async () => {
  if (typeof window.showOpenFilePicker !== "function") {
    status.textContent =
      "Deze browser ondersteunt deze bestandskiezer niet.";

    return;
  }

  if (changes.size > 0) {
    const continueOpening = window.confirm(
      "Je hebt niet-opgeslagen wijzigingen. Wil je deze verwerpen en een bestand openen?"
    );

    if (!continueOpening) {
      return;
    }
  }

  try {
    const [fileHandle] = await window.showOpenFilePicker({
      multiple: false,
      types: [
        {
          description: "CSS-bestand",
          accept: {
            "text/css": [".css"]
          }
        }
      ]
    });

    const file = await fileHandle.getFile();
    const cssText = await file.text();

    const cssWithoutComments = cssText.replace(
      /\/\*[\s\S]*?\*\//g,
      ""
    );

    const hasHeaderBackground =
      /--theme-header-background\s*:/.test(cssWithoutComments);

    const hasHeaderText =
      /--theme-header-text\s*:/.test(cssWithoutComments);

    if (!hasHeaderBackground || !hasHeaderText) {
      status.textContent =
        "Kies een CSS-bestand met beide header-variabelen.";

      return;
    }

    openedFileHandle = fileHandle;
    originalCssText = cssText;
    openedFileName = file.name;

    changes.clear();
    	originalColors.clear();

    updateSaveButton();
    showSelectedComponent();

    status.textContent = `Geopend: ${openedFileName}`;
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    status.textContent = "Het bestand kon niet worden geopend.";
    console.error(error);
  }
});

// Maak een nieuwe Galgje-afbeelding met de gekozen kleur.
async function createHangmanImage(color) {
  const image = new Image();

  image.src = "./assets/games/hangman.png";

  await image.decode();

  const canvas = document.createElement("canvas");

  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("De afbeelding kan niet worden bewerkt.");
  }

  // Teken de volledige originele afbeelding.
  context.drawImage(image, 0, 0);

  // Kleur alleen de zichtbare delen van de afbeelding.
  context.globalCompositeOperation = "source-in";
  context.fillStyle = color;

  context.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  // Zet het resultaat om naar een PNG-bestand.
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error("PNG aanmaken is mislukt."));
      }
    }, "image/png");
  });
}

// Download the changed Hangman image.
function downloadHangmanImage(blob) {
  const downloadUrl = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = "hangman.png";

  document.body.appendChild(link);

  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(downloadUrl);
  }, 1000);
}

// Download the changed memory image.
function downloadMemoryImage(svgText) {
  const file = new Blob(
    [svgText],
    { type: "image/svg+xml;charset=utf-8" }
  );

  const downloadUrl = URL.createObjectURL(file);

  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = "card_back.svg";

  document.body.appendChild(link);

  link.click();
  link.remove();

  setTimeout(() => {
    URL.revokeObjectURL(downloadUrl);
  }, 1000);
}

// Controleer of de Memory-afbeelding is gewijzigd.
async function getChangedMemoryImage() {
  if (
    changes.has("--theme-game-memory-background") ||
    changes.has("--theme-game-memory-pattern")
  ) {
    return await createMemorySvg(preview.contentDocument);
  }

  return null;
}

function createUpdatedCss(sourceCss = originalCssText) {
  // Maak een zoekversie zonder commentaar.
  // Spaties behouden de oorspronkelijke posities in de tekst.
  const searchableCss = sourceCss.replace(
    /\/\*[\s\S]*?\*\//g,
    comment => " ".repeat(comment.length)
  );

  const replacements = [];

  const declarations =
    /(--[\w-]+)\s*:\s*([^;{}]*);/g;

  for (const match of searchableCss.matchAll(declarations)) {
    const name = match[1];

    if (!changes.has(name)) {
      continue;
    }

    const colonPosition = searchableCss.indexOf(":", match.index);
    const semicolonPosition = match.index + match[0].length - 1;

    const valueArea = searchableCss.slice(
      colonPosition + 1,
      semicolonPosition
    );

    const firstCharacter = valueArea.search(/\S/);

    if (firstCharacter === -1) {
      throw new Error(`De variabele ${name} heeft een lege waarde.`);
    }

    const start = colonPosition + 1 + firstCharacter;
    const end = colonPosition + 1 + valueArea.trimEnd().length;

    // Voorkom dat commentaar binnen een waarde wordt verwijderd.
    if (sourceCss.slice(start, end).includes("/*")) {
      throw new Error(`Controleer het commentaar binnen ${name}.`);
    }

    const oldValue = sourceCss.slice(start, end);
    const priority = /\s*!important\s*$/i.test(oldValue)
      ? " !important"
      : "";

    replacements.push({
      start,
      end,
      value: changes.get(name) + priority
    });
  }

  let updatedCss = sourceCss;

  // Werk van achter naar voren, zodat tekstposities geldig blijven.
  for (const replacement of replacements.reverse()) {
    updatedCss =
      updatedCss.slice(0, replacement.start) +
      replacement.value +
      updatedCss.slice(replacement.end);
  }

  return updatedCss;
}

const downloadButton = document.querySelector("#download");

downloadButton.addEventListener("click", async () => {
  try {
    let sourceCss = originalCssText;

    // Gebruik het standaardbestand als er geen bestand is geopend.
    if (sourceCss === null) {
      const response = await fetch(
        "./thema/theme-variabeles-dlearning.css"
      );

      if (!response.ok) {
        throw new Error("Het standaardbestand kon niet worden geladen.");
      }

      sourceCss = await response.text();
    }

    const updatedCss = createUpdatedCss(sourceCss);

    // Genereer de aangepaste Memory-afbeelding.
    const memoryImage = await getChangedMemoryImage();

    // Controleer of de kleur van Galgje is gewijzigd.
let hangmanImage = null;

if (changes.has("--theme-game-hangman-color")) {
  const hangmanColor =
    changes.get("--theme-game-hangman-color");

  hangmanImage = await createHangmanImage(hangmanColor);
}

    const file = new Blob(
      [updatedCss],
      { type: "text/css;charset=utf-8" }
    );

    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "custom-theme.css";
    document.body.appendChild(link);
    link.click();
    link.remove();

    if (hangmanImage) {
      downloadHangmanImage(hangmanImage);
    }
    if (memoryImage) {
     downloadMemoryImage(memoryImage);
}

    setTimeout(() => {
      URL.revokeObjectURL(downloadUrl);
    }, 1000);

    status.textContent =
      "Download gestart. Het oorspronkelijke bestand is niet overschreven.";
  } catch (error) {
    status.textContent = error.message;
    console.error(error);
  }
});

saveButton.addEventListener("click", async () => {
  if (!openedFileHandle || changes.size === 0) {
    return;
  }

  saveButton.disabled = true;

  // Blokkeer tijdelijk het wijzigen en openen tijdens het opslaan.
  const editingControls = [
    ...document.querySelectorAll("#controls input"),
    openButton,
    resetButton,
    componentSelect
  ];

  const previousDisabledStates = editingControls.map(
    element => element.disabled
  );

  editingControls.forEach(element => {
    element.disabled = true;
  });

  let writable = null;

try {
  const permission = await openedFileHandle.requestPermission({
    mode: "readwrite"
  });

  if (permission !== "granted") {
    status.textContent =
      "Geen schrijftoestemming gekregen. Je wijzigingen zijn nog aanwezig.";

    return;
  }

  const updatedCss = createUpdatedCss();

  // Genarate the changed memory image.
  const memoryImage = await getChangedMemoryImage();

// Controleer of de kleur van Galgje is gewijzigd.
let hangmanImage = null;

if (changes.has("--theme-game-hangman-color")) {
  const hangmanColor =
    changes.get("--theme-game-hangman-color");

  hangmanImage = await createHangmanImage(hangmanColor);
}

writable = await openedFileHandle.createWritable();

    await writable.write(updatedCss);
    await writable.close();

    writable = null;

    // Download the image after the CSS is saved.
   if (hangmanImage) {
     downloadHangmanImage(hangmanImage);
   }
   if (memoryImage) {
     downloadMemoryImage(memoryImage);
   }
  
    // De opgeslagen versie wordt het nieuwe uitgangspunt.
    originalCssText = updatedCss;

    changes.clear();
    	originalColors.clear();

    showSelectedComponent();

    if (hangmanImage) {
  status.textContent =
    `Opgeslagen: ${openedFileName}. Download van hangman.png gestart.`;
} else {
  status.textContent =
    `Opgeslagen: ${openedFileName}`;
}
  } catch (error) {
    if (writable !== null) {
      await writable.abort().catch(() => {});
    }

   status.textContent =
  `Opslaan mislukt: ${error.name} — ${error.message}`;

console.error("Fout bij opslaan:", error);
  } finally {
    editingControls.forEach((element, index) => {
      element.disabled = previousDisabledStates[index];
    });

    updateSaveButton();
  }
});
updateSaveButton();
showSelectedComponent();


