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
      { key: "buttons", label: "Buttons en Labels" },
      /*{ key: "accordion_lists", label: "Accordeon en lijsten" },*/
      { key: "tables", label: "Tabellen" },
      { key: "images", label: "Afbeeldingenreeks" },
      /*{ key: "interactions", label: "Interacties" }*/
    ]
  },
  {
    label: "Extra eigenschappen",
    items: [
      { key: "glossary", label: "Glossary / woordenlijst" },
      { key: "dialog", label: "Dialoogvensters" },
      { key: "resources", label: "Bronnen" },
      { key: "audio", label: "Audio" },
      { key: "page_timer", label: "Timer" },
      { key: "sidebar", label: "Zijpaneel" },
      { key: "link", label: "Linkjes" },
    ]
  }
];

// Andere pagina’s activeren we zodra hun voorbeeld werkt.
const availableComponents = new Set([
  "navigation",
  "panels",
  "buttons",
  "tables",
  "images"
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

    if (componentSelect.value === "buttons") {
      loadButtonsControls(previewDocument);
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

function createUpdatedCss() {
  // Maak een zoekversie zonder commentaar.
  // Spaties behouden de oorspronkelijke posities in de tekst.
  const searchableCss = originalCssText.replace(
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
    if (originalCssText.slice(start, end).includes("/*")) {
      throw new Error(`Controleer het commentaar binnen ${name}.`);
    }

    const oldValue = originalCssText.slice(start, end);
    const priority = /\s*!important\s*$/i.test(oldValue)
      ? " !important"
      : "";

    replacements.push({
      start,
      end,
      value: changes.get(name) + priority
    });
  }

  let updatedCss = originalCssText;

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

downloadButton.addEventListener("click", () => {
  if (originalCssText === null) {
    status.textContent = "Open eerst een CSS-variabelenbestand.";
    return;
  }

  try {
    const updatedCss = createUpdatedCss();

    const file = new Blob(
      [updatedCss],
      { type: "text/css;charset=utf-8" }
    );

    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = openedFileName;

    document.body.appendChild(link);
    link.click();
    link.remove();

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

  writable = await openedFileHandle.createWritable();

    await writable.write(updatedCss);
    await writable.close();

    writable = null;

    // De opgeslagen versie wordt het nieuwe uitgangspunt.
    originalCssText = updatedCss;

    changes.clear();
    	originalColors.clear();

    showSelectedComponent();

    status.textContent = `Opgeslagen: ${openedFileName}`;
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


