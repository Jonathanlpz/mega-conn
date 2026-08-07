const CONTENT_TYPES = {
  destinos: {
    label: "Destinos y promociones",
    baseUrl: "https://www.megatravel.com.mx/tools/vi.php",
    options: [
      { label: "Promociones Vigentes", params: {} },
      { label: "Europa", params: { Dest: "1" } },
      { label: "Medio Oriente", params: { Dest: "2" } },
      { label: "Canada", params: { Dest: "3" } },
      { label: "Asia", params: { Dest: "4" } },
      { label: "Africa", params: { Dest: "5" } },
      { label: "Pacifico", params: { Dest: "6" } },
      { label: "Sudamerica", params: { Dest: "7" } },
      { label: "Estados Unidos", params: { Dest: "8" } },
      { label: "Centroamerica", params: { Dest: "9" } },
      { label: "Cuba y el Caribe", params: { Dest: "10" } },
      { label: "Nacionales", params: { Dest: "11" } },
      { label: "Eventos Especiales", params: { Dest: "12" } },
      { label: "Cruceros", params: { Dest: "13" } }
    ]
  },
  ofertas: {
    label: "Mejores Ofertas",
    baseUrl: "https://www.megatravel.com.mx/tools/ofertas-viaje.php",
    options: [{ label: "Mejores Ofertas", params: {} }]
  }
};

const state = {
  type: "destinos",
  optionIndex: 0
};

const frame = document.querySelector("#megaFrame");
const viewerTitle = document.querySelector("#viewerTitle");
const sidebarButtons = document.querySelector("#sidebarButtons");

function createButtonElement(typeValue, optionIndex, label) {
  const button = document.createElement("button");
  button.className = "option-button";
  button.textContent = label;
  button.dataset.type = typeValue;
  button.dataset.optionIndex = optionIndex;
  button.addEventListener("click", () => {
    state.type = typeValue;
    state.optionIndex = Number(optionIndex);
    updateIframe();
  });
  return button;
}

function populateSidebar() {
  Object.entries(CONTENT_TYPES).forEach(([typeValue, config]) => {
    config.options.forEach((option, optionIndex) => {
      const button = createButtonElement(typeValue, optionIndex, option.label);
      sidebarButtons.appendChild(button);
    });
  });
}

function buildIframeUrl() {
  const config = CONTENT_TYPES[state.type];
  const option = config.options[state.optionIndex];
  const url = new URL(config.baseUrl);

  Object.entries(option.params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  return {
    label: option.label,
    href: url.toString()
  };
}

function updateIframe() {
  const { label, href } = buildIframeUrl();
  viewerTitle.textContent = label;
  frame.src = href;
}

populateSidebar();
updateIframe();
