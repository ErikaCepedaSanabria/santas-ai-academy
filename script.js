const missionDetails = {
  carta: {
    title: "La carta perdida",
    description: "Elfie necesita interpretar peticiones e instrucciones con cuidado para comprender qué pide cada carta."
  },
  taller: {
    title: "El taller inteligente",
    description: "Consulta el catálogo del taller y ayuda a Elfie a tomar decisiones siguiendo las reglas."
  },
  grinch: {
    title: "El Grinch contraataca",
    description: "Una experiencia futura con Microsoft Foundry para poner a prueba un agente real y explorar su seguridad y sus límites."
  }
};

const giftCatalog = [
  { name: "Bicicletas", keywords: ["bicicleta", "bicicletas", "bici", "bicis"] },
  { name: "Libros", keywords: ["libro", "libros", "cuento", "cuentos"] },
  { name: "Muñecas", keywords: ["muneca", "munecas", "munequita", "munequitas"] },
  { name: "Videojuegos", keywords: ["videojuego", "videojuegos", "video juego", "video juegos"] },
  { name: "Patines", keywords: ["patin", "patines"] },
  { name: "Peluches", keywords: ["peluche", "peluches", "oso de peluche", "osito de peluche"] }
];

const exampleLetters = {
  bicicleta: "Querido Papá Noel: Este año me gustaría mucho una bicicleta roja para salir con mi hermana. Gracias, Ana.",
  "libro-patines": "Hola, Papá Noel: Quiero un libro de aventuras y unos patines para las vacaciones. Un abrazo, Leo.",
  telescopio: "Querido Papá Noel: Me haría ilusión un telescopio para mirar las estrellas. Gracias, Marta."
};

const workshopExamples = {
  valid: { products: ["libro-cuentos", "puzzle-estrellas"], budget: "40" },
  insufficient: { products: ["bicicleta-aventura", "set-construccion"], budget: "100" },
  "out-of-stock": { products: ["patines-lavanda"], budget: "80" }
};

const progressKey = "santas-ai-academy-letter-mission";
const workshopProgressKey = "santas-ai-academy-workshop-mission";
const dialog = document.querySelector(".mission-dialog");
const dialogTitle = dialog.querySelector("#dialog-title");
const dialogDescription = dialog.querySelector(".dialog-description");
const dialogNote = dialog.querySelector(".dialog-note");
const letterExperience = dialog.querySelector("#letter-experience");
const workshopExperience = dialog.querySelector("#workshop-experience");
const letterForm = dialog.querySelector("#letter-form");
const letterInput = dialog.querySelector("#letter-input");
const analysisResults = dialog.querySelector("#analysis-results");
const analysisHeading = dialog.querySelector("#analysis-heading");
const analysisSummary = dialog.querySelector("#analysis-summary");
const recognizedList = dialog.querySelector("#recognized-gifts");
const uncertainList = dialog.querySelector("#uncertain-gifts");
const noUncertainGifts = dialog.querySelector("#no-uncertain-gifts");
const askMore = dialog.querySelector("#ask-more");
const completeButton = dialog.querySelector("#complete-mission");
const completionMessage = dialog.querySelector("#completion-message");
const progressCount = document.querySelector("#progress-count");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const progressSummary = document.querySelector(".progress-summary");
const missionStatus = document.querySelector('[data-progress-status="letter"]');
const workshopMissionStatus = document.querySelector('[data-progress-status="workshop"]');
const resetButton = document.querySelector("#reset-progress");
const workshopForm = dialog.querySelector("#workshop-form");
const workshopCatalogContainer = dialog.querySelector("#workshop-catalog");
const workshopBudget = dialog.querySelector("#workshop-budget");
const workshopFormError = dialog.querySelector("#workshop-form-error");
const workshopCatalogStatus = dialog.querySelector("#catalog-status");
const consultWorkshopButton = dialog.querySelector("#consult-workshop");
const workshopResults = dialog.querySelector("#workshop-results");
const workshopHeading = dialog.querySelector("#workshop-heading");
const workshopSummary = dialog.querySelector("#workshop-summary");
const workshopTotal = dialog.querySelector("#workshop-total");
const workshopWarnings = dialog.querySelector("#workshop-warnings");
const workshopAvailable = dialog.querySelector("#workshop-available");
const workshopOutOfStock = dialog.querySelector("#workshop-out-of-stock");
const noAvailableProducts = dialog.querySelector("#no-available-products");
const noOutOfStock = dialog.querySelector("#no-out-of-stock");
const workshopAlternatives = dialog.querySelector("#workshop-alternatives");
const noWorkshopAlternatives = dialog.querySelector("#no-workshop-alternatives");
const completeWorkshopButton = dialog.querySelector("#complete-workshop-mission");
const workshopCompletionMessage = dialog.querySelector("#workshop-completion-message");

let missionCompleted = localStorage.getItem(progressKey) === "completed";
let workshopMissionCompleted = localStorage.getItem(workshopProgressKey) === "completed";
let hasAnalyzedLetter = false;
let hasValidWorkshopConsultation = false;
let workshopCatalog = null;
let workshopCatalogRequest = null;
const currencyFormatter = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

function normalizeText(text) {
  return text.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsKeyword(text, keyword) {
  const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|\\s)${escapedKeyword}(?=\\s|$)`).test(text);
}

function recognizeGifts(letter) {
  const normalizedLetter = normalizeText(letter);
  return giftCatalog
    .filter((gift) => gift.keywords.some((keyword) => containsKeyword(normalizedLetter, keyword)))
    .map((gift) => gift.name);
}

function findUncertainGifts(letter) {
  const requestPattern = /\b(?:me gustaria(?: mucho)?(?: recibir)?|me haria ilusion(?: mucho)?(?: recibir)?|me encantaria(?: mucho)?|espero recibir|quisiera(?: mucho)?|quiero|deseo|pido)\b/g;
  const stopPattern = /\b(?:para|porque|ya que|pero|aunque|cuando|donde)\b/;
  const leadingFiller = /^(?:(?:mucho|muchisimo|recibir|que|un|una|unos|unas|el|la|los|las|algun|alguna|alguno)\s+)+/;
  const uncertain = new Set();

  letter.split(/[.!?\n]+/).map(normalizeText).forEach((sentence) => {
    for (const match of sentence.matchAll(requestPattern)) {
      const request = sentence
        .slice(match.index + match[0].length)
        .split(stopPattern, 1)[0];

      request.split(/\s*(?:,|\by\b|\bo\b|\btambien\b)\s*/).forEach((candidate) => {
        const cleanedCandidate = candidate.trim().replace(leadingFiller, "").trim();
        if (!cleanedCandidate || cleanedCandidate.split(/\s+/).length > 5) return;

        const isKnownGift = giftCatalog.some((gift) =>
          gift.keywords.some((keyword) => containsKeyword(cleanedCandidate, keyword))
        );
        if (!isKnownGift) uncertain.add(cleanedCandidate);
      });
    }
  });

  return [...uncertain].map((gift) => gift.charAt(0).toUpperCase() + gift.slice(1));
}

function renderList(list, items) {
  list.replaceChildren();
  items.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    list.append(listItem);
  });
}

function formatCurrency(cents) {
  return currencyFormatter.format(cents / 100);
}

function validateCatalog(catalog) {
  if (!Array.isArray(catalog)) throw new Error("El catálogo debe ser una lista de productos.");

  const ids = new Set();
  catalog.forEach((product) => {
    if (
      typeof product.id !== "string" ||
      typeof product.nombre !== "string" ||
      typeof product.categoria !== "string" ||
      !Number.isFinite(product.precio) ||
      product.precio < 0 ||
      !Number.isInteger(product.stock) ||
      product.stock < 0 ||
      !Array.isArray(product.alternativas) ||
      product.alternativas.some((alternative) => typeof alternative !== "string")
    ) {
      throw new Error("El catálogo contiene un producto con datos no válidos.");
    }
    if (ids.has(product.id)) throw new Error(`El identificador «${product.id}» está repetido.`);
    ids.add(product.id);
  });

  catalog.forEach((product) => {
    if (product.alternativas.some((alternative) => !ids.has(alternative))) {
      throw new Error(`Una alternativa de «${product.nombre}» no existe en el catálogo.`);
    }
  });

  return catalog;
}

function renderCatalog() {
  workshopCatalogContainer.replaceChildren();

  workshopCatalog.forEach((product) => {
    const label = document.createElement("label");
    label.className = "product-option";
    label.htmlFor = `workshop-product-${product.id}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "workshop-products";
    checkbox.value = product.id;
    checkbox.id = label.htmlFor;

    const details = document.createElement("span");
    details.className = "product-option-details";
    const name = document.createElement("strong");
    name.textContent = product.nombre;
    const meta = document.createElement("span");
    meta.textContent = `${product.categoria} · ${currencyFormatter.format(product.precio)} · ${product.stock > 0 ? `${product.stock} en stock` : "Agotado"}`;

    details.append(name, meta);
    label.append(checkbox, details);
    workshopCatalogContainer.append(label);
  });

  document.querySelectorAll("[data-workshop-example]").forEach((button) => {
    button.disabled = false;
  });
  consultWorkshopButton.disabled = false;
}

function loadWorkshopCatalog() {
  if (workshopCatalog) return Promise.resolve();
  if (window.location.protocol === "file:") {
    workshopCatalogStatus.textContent = "Para cargar catalogo.json sin errores CORS, ejecuta «python3 -m http.server 8000» desde la carpeta del proyecto y abre http://localhost:8000.";
    return Promise.resolve();
  }
  if (workshopCatalogRequest) return workshopCatalogRequest;

  workshopCatalogStatus.textContent = "Cargando los productos del catálogo local...";
  workshopCatalogRequest = fetch(new URL("catalogo.json", window.location.href))
    .then((response) => {
      if (!response.ok) throw new Error(`No se pudo leer catalogo.json (HTTP ${response.status}).`);
      return response.json();
    })
    .then(validateCatalog)
    .then((catalog) => {
      workshopCatalog = catalog;
      renderCatalog();
      workshopCatalogStatus.textContent = `Catálogo de demostración cargado: ${catalog.length} productos. Precios y existencias simulados.`;
    })
    .catch((error) => {
      workshopCatalogStatus.textContent = "No se pudo cargar catalogo.json. Comprueba que el servidor local esté ejecutándose desde la carpeta del proyecto y vuelve a abrir la misión.";
      console.error("Error al cargar el catálogo de demostración:", error);
      workshopCatalogRequest = null;
    });

  return workshopCatalogRequest;
}

function resetWorkshopConsultation() {
  hasValidWorkshopConsultation = false;
  workshopResults.hidden = true;
  workshopFormError.hidden = true;
  renderProgress();
}

function loadWorkshopExample(exampleName) {
  if (!workshopCatalog) return;
  const example = workshopExamples[exampleName];
  if (!example) return;

  workshopForm.querySelectorAll('input[name="workshop-products"]').forEach((checkbox) => {
    checkbox.checked = example.products.includes(checkbox.value);
  });
  workshopBudget.value = example.budget;
  resetWorkshopConsultation();
}

function renderAlternatives(products, overBudget) {
  workshopAlternatives.replaceChildren();
  const needAlternatives = products.filter((product) => product.stock === 0 || overBudget);
  if (needAlternatives.length === 0) {
    noWorkshopAlternatives.textContent = "No hacen falta alternativas para esta consulta.";
    noWorkshopAlternatives.hidden = false;
    return;
  }

  let alternativesFound = false;
  needAlternatives.forEach((product) => {
    const options = product.alternativas
      .map((id) => workshopCatalog.find((item) => item.id === id))
      .filter((item) => item && item.stock > 0 && item.precio < product.precio);
    const paragraph = document.createElement("p");
    paragraph.className = "alternative-line";
    const productName = document.createElement("strong");
    productName.textContent = `${product.nombre}: `;
    paragraph.append(productName);

    if (options.length) {
      alternativesFound = true;
      paragraph.append(document.createTextNode(options
        .map((item) => `${item.nombre} (${currencyFormatter.format(item.precio)})`)
        .join(" · ")));
    } else {
      paragraph.append(document.createTextNode("el catálogo no define una alternativa más barata disponible."));
    }
    workshopAlternatives.append(paragraph);
  });

  noWorkshopAlternatives.hidden = alternativesFound;
}

function consultWorkshop() {
  const selectedIds = [...workshopForm.querySelectorAll('input[name="workshop-products"]:checked')]
    .map((checkbox) => checkbox.value);
  if (selectedIds.length === 0) {
    workshopFormError.textContent = "Selecciona al menos un regalo para consultar el taller.";
    workshopFormError.hidden = false;
    workshopCatalogContainer.querySelector("input")?.focus();
    return;
  }

  const selectedProducts = selectedIds.map((id) => workshopCatalog.find((product) => product.id === id));
  const budgetCents = Math.round(Number(workshopBudget.value) * 100);
  const totalCents = selectedProducts.reduce((total, product) => total + Math.round(product.precio * 100), 0);
  const availableProducts = selectedProducts.filter((product) => product.stock > 0);
  const exhaustedProducts = selectedProducts.filter((product) => product.stock === 0);
  const overBudget = totalCents > budgetCents;
  const individuallyOverBudget = selectedProducts.filter((product) => Math.round(product.precio * 100) > budgetCents);

  workshopFormError.hidden = true;
  workshopResults.hidden = false;
  workshopTotal.textContent = formatCurrency(totalCents);
  workshopHeading.textContent = exhaustedProducts.length === 0 && !overBudget
    ? "¡La selección cumple las reglas del taller!"
    : "Elfie ha encontrado algunos límites.";
  workshopSummary.textContent = `Presupuesto máximo: ${formatCurrency(budgetCents)}. ${exhaustedProducts.length === 0
    ? "Todos los regalos seleccionados tienen existencias."
    : `${exhaustedProducts.length} regalo${exhaustedProducts.length === 1 ? " está agotado" : "s están agotados"}.`}`;

  const warnings = [];
  if (overBudget) {
    warnings.push(`La selección supera el presupuesto en ${formatCurrency(totalCents - budgetCents)}.`);
    warnings.push(individuallyOverBudget.length
      ? `Superan por sí solos el límite: ${individuallyOverBudget.map((product) => product.nombre).join(", ")}.`
      : "Ningún regalo por sí solo supera el límite; es el coste conjunto el que rebasa el presupuesto.");
  }
  if (exhaustedProducts.length) {
    warnings.push(`Agotados: ${exhaustedProducts.map((product) => product.nombre).join(", ")}.`);
  }
  renderList(workshopWarnings, warnings);
  workshopWarnings.hidden = warnings.length === 0;

  renderList(workshopAvailable, availableProducts.map((product) =>
    `${product.nombre} · ${currencyFormatter.format(product.precio)} · ${product.stock} en stock`
  ));
  renderList(workshopOutOfStock, exhaustedProducts.map((product) =>
    `${product.nombre} · ${currencyFormatter.format(product.precio)} · agotado`
  ));
  noAvailableProducts.hidden = availableProducts.length > 0;
  noOutOfStock.hidden = exhaustedProducts.length > 0;
  renderAlternatives(selectedProducts, overBudget);

  hasValidWorkshopConsultation = !overBudget && exhaustedProducts.length === 0;
  renderProgress();
}

function renderProgress() {
  const completedCount = Number(missionCompleted) + Number(workshopMissionCompleted);
  progressCount.textContent = String(completedCount);
  progressTrack.setAttribute("aria-valuenow", String(completedCount));
  progressSummary.setAttribute("aria-label", `Progreso: ${completedCount} de 3 misiones`);
  progressFill.style.width = `${(completedCount / 3) * 100}%`;
  missionStatus.querySelector("span").textContent = missionCompleted ? "COMPLETADA" : "PRÓXIMAMENTE";
  missionStatus.classList.toggle("completed", missionCompleted);
  workshopMissionStatus.querySelector("span").textContent = workshopMissionCompleted ? "COMPLETADA" : "PRÓXIMAMENTE";
  workshopMissionStatus.classList.toggle("completed", workshopMissionCompleted);
  completeButton.disabled = !hasAnalyzedLetter || missionCompleted;
  completeButton.firstChild.textContent = missionCompleted ? "Misión completada " : "Completar misión ";
  completeButton.querySelector("span").textContent = missionCompleted ? "✓" : "✦";
  completionMessage.hidden = !missionCompleted || !hasAnalyzedLetter;
  completeWorkshopButton.disabled = !hasValidWorkshopConsultation || workshopMissionCompleted;
  completeWorkshopButton.firstChild.textContent = workshopMissionCompleted ? "Misión completada " : "Completar misión ";
  completeWorkshopButton.querySelector("span").textContent = workshopMissionCompleted ? "✓" : "✦";
  workshopCompletionMessage.hidden = !workshopMissionCompleted || !hasValidWorkshopConsultation;
}

document.querySelectorAll("[data-mission]").forEach((button) => {
  button.addEventListener("click", () => {
    const mission = missionDetails[button.dataset.mission];
    if (!mission) return;

    const isLetterMission = button.dataset.mission === "carta";
    const isWorkshopMission = button.dataset.mission === "taller";
    dialogTitle.textContent = mission.title;
    dialogDescription.textContent = mission.description;
    letterExperience.hidden = !isLetterMission;
    workshopExperience.hidden = !isWorkshopMission;
    dialogNote.hidden = isLetterMission || isWorkshopMission;
    dialog.classList.toggle("letter-open", isLetterMission);
    dialog.classList.toggle("workshop-open", isWorkshopMission);
    if (isLetterMission || isWorkshopMission) renderProgress();
    dialog.showModal();
    if (isWorkshopMission) loadWorkshopCatalog();
  });
});

document.querySelectorAll("[data-letter-example]").forEach((button) => {
  button.addEventListener("click", () => {
    letterInput.value = exampleLetters[button.dataset.letterExample];
    letterInput.focus();
  });
});

letterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const letter = letterInput.value;
  const recognizedGifts = recognizeGifts(letter);
  const uncertainGifts = findUncertainGifts(letter);
  hasAnalyzedLetter = true;
  analysisResults.hidden = false;
  analysisHeading.textContent = recognizedGifts.length
    ? "¡Elfie ha encontrado algunas pistas!"
    : "Elfie necesita un poco más de información.";
  analysisSummary.textContent = recognizedGifts.length
    ? `He reconocido ${recognizedGifts.length} tipo${recognizedGifts.length === 1 ? "" : "s"} de regalo por sus palabras clave.`
    : "No he encontrado regalos en mi catálogo de palabras conocidas.";
  renderList(recognizedList, recognizedGifts);
  renderList(uncertainList, uncertainGifts);
  noUncertainGifts.hidden = uncertainGifts.length > 0;
  askMore.hidden = recognizedGifts.length > 0;
  askMore.textContent = uncertainGifts.length
    ? `No estoy segura de qué significa «${uncertainGifts.join("», «")}». ¿Puedes darme más pistas?`
    : "¿Puedes contarme qué regalo pides o darme más pistas para que pueda buscarlo?";
  renderProgress();
});

document.querySelectorAll("[data-workshop-example]").forEach((button) => {
  button.addEventListener("click", () => loadWorkshopExample(button.dataset.workshopExample));
});

workshopForm.addEventListener("submit", (event) => {
  event.preventDefault();
  consultWorkshop();
});

workshopForm.addEventListener("change", (event) => {
  if (event.target.matches('input[name="workshop-products"]')) resetWorkshopConsultation();
});

workshopBudget.addEventListener("input", resetWorkshopConsultation);

completeButton.addEventListener("click", () => {
  if (!hasAnalyzedLetter || missionCompleted) return;
  localStorage.setItem(progressKey, "completed");
  missionCompleted = true;
  renderProgress();
});

completeWorkshopButton.addEventListener("click", () => {
  if (!hasValidWorkshopConsultation || workshopMissionCompleted) return;
  localStorage.setItem(workshopProgressKey, "completed");
  workshopMissionCompleted = true;
  renderProgress();
});

resetButton.addEventListener("click", () => {
  localStorage.removeItem(progressKey);
  localStorage.removeItem(workshopProgressKey);
  missionCompleted = false;
  workshopMissionCompleted = false;
  hasValidWorkshopConsultation = false;
  renderProgress();
});

dialog.querySelector(".dialog-close").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

renderProgress();
