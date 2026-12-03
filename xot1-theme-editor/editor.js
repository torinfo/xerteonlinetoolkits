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
              <section class="welcome-content">
              ${content}
              </section>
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
      { key: "navigation", label: "Welkom / navigatie" },
      { key: "panels", label: "Panelen" },
      { key: "tabs", label: "Tabs" },
      { key: "buttons", label: "Buttons" },
      { key: "labels", label: "Labels" },
      { key: "accordion_lists", label: "Accordeon en lijsten" },
      { key: "tables", label: "Tabellen" },
      { key: "images", label: "Afbeeldingen" },
      { key: "interactions", label: "Interacties" }
    ]
  },
  {
    label: "Extra eigenschappen",
    items: [
      { key: "glossary", label: "Glossary / woordenlijst" },
      { key: "dialog", label: "Dialoogvensters" },
      { key: "resources", label: "Bronnen" },
      { key: "audio", label: "Audio" },
      { key: "page_timer", label: "Timer" }
    ]
  }
];

// Andere pagina’s activeren we zodra hun voorbeeld werkt.
const availableComponents = new Set(["navigation", "panels"]);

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
    <section class="panels-example">
      <h2>Voorbeeld van panelen</h2>

      <p>
        Panelen groeperen informatie binnen je leerobject.
      </p>

      <div class="panels-grid">
        <section class="panel">
          <h3>Uitleg</h3>
          <p>
            Hier staat uitleg over het onderwerp.
            Dit paneel gebruikt de paneelkleuren van je thema.
          </p>
        </section>

        <section class="panel">
          <h3>Opdracht</h3>
          <p>
            Lees de uitleg en beantwoord de bijbehorende vraag.
          </p>
        </section>
      </div>
    </section>
  `, "Panelen");
}

function showSelectedComponent() {
  const selectedComponent = componentSelect.value;

  if (selectedComponent === "navigation") {
    showHeaderPreview();
    showHeaderControls();
  } else if (selectedComponent === "panels") {
    showPanelsPreview();
    showHeaderControls();

    const selection = document.querySelector("#selection");

    if (selection) {
      selection.textContent = "Panelen";
    }
  }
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

      <p>Selector: <code>#x_headerBlock</code></p>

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

  <p>Selector: <code>#x_footerBlock</code></p>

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
  <summary>Footerknoppen</summary>

  <p>Selector: <code>#x_footerBlock button</code></p>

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

preview.addEventListener("load", () => {
 if (!["navigation", "panels"].includes(componentSelect.value)) {
  return;
}



  const previewDocument = preview.contentDocument;
  const header = previewDocument.querySelector("#x_headerBlock");

  const headerBackground = document.querySelector("#headerBackground");
  const headerText = document.querySelector("#headerText");

  if (!header || !headerBackground || !headerText) {
    return;
  }
  
    if (originalCssText !== null) {
  const openedStyles = previewDocument.createElement("style");

  openedStyles.id = "openedThemeVariables";
  openedStyles.textContent = originalCssText;

  previewDocument.head.appendChild(openedStyles);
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
  ["#headerBackground", "--theme-header-background"],
  ["#headerText", "--theme-header-text"],
  ["#footerBackground", "--theme-footer-background"],
  ["#footerText", "--theme-footer-text"],
  ["#footerButtonColor", "--theme-ui-button-background"],
  ["#footerButtonHover", "--theme-ui-button-hover-background"],
  ["#footerButtonActive", "--theme-ui-button-active-state-color"],
  ["#progressBackground", "--theme-footer-progress-bar-background"],
  ["#progressComplete", "--theme-progress-bar-complete"]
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


