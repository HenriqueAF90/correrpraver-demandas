const root = document.documentElement;
const form = document.getElementById('demand-form');
const feedback = document.getElementById('form-feedback');
const summaryField = document.getElementById('resumo-gerado');
const copyButton = document.getElementById('copy-button');
const whatsappButton = document.getElementById('whatsapp-button');
const fixedDemand = document.getElementById('demanda-fixa');
const fixedFields = document.getElementById('campos-fixos');
const themeToggle = document.getElementById('theme-toggle');
const fontToggle = document.getElementById('font-toggle');
const fontReset = document.getElementById('font-reset');

const inputs = {
  nome: document.getElementById('nome-guiado'),
  modalidade: document.getElementById('modalidade'),
  distancia: document.getElementById('distancia'),
  pace: document.getElementById('pace'),
  data: document.getElementById('data'),
  local: document.getElementById('local'),
  frequencia: document.getElementById('frequencia'),
  disponibilidade: document.getElementById('disponibilidade'),
};

const errorNodes = {
  nome: document.getElementById('erro-nome'),
  modalidade: document.getElementById('erro-modalidade'),
  distancia: document.getElementById('erro-distancia'),
  pace: document.getElementById('erro-pace'),
  data: document.getElementById('erro-data'),
  local: document.getElementById('erro-local'),
  frequencia: document.getElementById('erro-frequencia'),
  disponibilidade: document.getElementById('erro-disponibilidade'),
};

const themeStorageKey = 'demandas-theme';
const fontStorageKey = 'demandas-font-scale';

function safeGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    return;
  }
}

function readThemePreference() {
  const savedTheme = safeGet(themeStorageKey);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle.textContent = theme === 'dark' ? 'Modo claro' : 'Modo escuro';
  safeSet(themeStorageKey, theme);
}

function readFontScale() {
  const savedScale = Number.parseFloat(safeGet(fontStorageKey));
  return Number.isFinite(savedScale) && savedScale > 0 ? savedScale : 1;
}

function applyFontScale(scale) {
  const clamped = Math.max(1, Math.min(scale, 1.6));
  root.style.setProperty('--font-scale', clamped.toFixed(2));
  safeSet(fontStorageKey, String(clamped));
  return clamped;
}

function clearErrors() {
  Object.values(errorNodes).forEach((node) => {
    node.textContent = '';
  });

  Object.values(inputs).forEach((input) => {
    input.removeAttribute('aria-invalid');
  });
}

function setFieldError(fieldName, message) {
  const input = inputs[fieldName];
  const errorNode = errorNodes[fieldName];
  if (!input || !errorNode) {
    return;
  }

  input.setAttribute('aria-invalid', 'true');
  errorNode.textContent = message;
}

function normalizeText(value) {
  return value.trim().replace(/\s+/g, ' ');
}

function formatDistance(value) {
  const numeric = Number.parseFloat(value.replace(',', '.'));
  if (!Number.isFinite(numeric)) {
    return '';
  }

  const formatted = new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: 2,
  }).format(numeric);

  return `${formatted}km`;
}

function formatDate(value) {
  if (!value) {
    return '';
  }

  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) {
    return '';
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(date);
}

function buildSummary() {
  const lines = [];

  lines.push(`Nome do guiado: ${normalizeText(inputs.nome.value)}`);

  const modalidade = inputs.modalidade.options[inputs.modalidade.selectedIndex]?.text ?? '';
  lines.push(`Modalidade: ${normalizeText(modalidade)}`);

  lines.push(`Distância: ${formatDistance(inputs.distancia.value)}`);
  lines.push(`Ritmo (pace): ${normalizeText(inputs.pace.value)}`);
  lines.push(`Data: ${formatDate(inputs.data.value)}`);
  lines.push(`Local: ${normalizeText(inputs.local.value)}`);

  if (fixedDemand.checked) {
    lines.push(`Frequência (caso seja demanda fixa): ${normalizeText(inputs.frequencia.value)}`);
    lines.push(`Disponibilidade (caso seja demanda fixa): ${normalizeText(inputs.disponibilidade.value)}`);
  }

  return lines.join('\n');
}

function validateForm(options = {}) {
  const { showErrors = false } = options;

  if (showErrors) {
    clearErrors();
  }

  const nome = normalizeText(inputs.nome.value);
  const modalidade = inputs.modalidade.value;
  const distanciaRaw = normalizeText(inputs.distancia.value);
  const pace = normalizeText(inputs.pace.value);
  const data = inputs.data.value;
  const local = normalizeText(inputs.local.value);
  const frequencia = normalizeText(inputs.frequencia.value);
  const disponibilidade = normalizeText(inputs.disponibilidade.value);

  let isValid = true;

  if (!nome) {
    if (showErrors) setFieldError('nome', 'Informe o nome do guiado.');
    isValid = false;
  }

  if (!modalidade) {
    if (showErrors) setFieldError('modalidade', 'Selecione uma modalidade.');
    isValid = false;
  }

  const distancia = Number.parseFloat(distanciaRaw.replace(',', '.'));
  if (!distanciaRaw || !Number.isFinite(distancia) || distancia <= 0) {
    if (showErrors) setFieldError('distancia', 'Informe uma distancia maior que zero.');
    isValid = false;
  }

  if (!pace) {
    if (showErrors) setFieldError('pace', 'Informe o ritmo (pace).');
    isValid = false;
  }

  if (!data) {
    if (showErrors) setFieldError('data', 'Selecione a data da demanda.');
    isValid = false;
  }

  if (!local) {
    if (showErrors) setFieldError('local', 'Informe o local da demanda.');
    isValid = false;
  }

  if (fixedDemand.checked) {
    if (!frequencia) {
      if (showErrors) setFieldError('frequencia', 'Informe a frequência da demanda fixa.');
      isValid = false;
    }

    if (!disponibilidade) {
      if (showErrors) setFieldError('disponibilidade', 'Informe a disponibilidade da demanda fixa.');
      isValid = false;
    }
  }

  return isValid;
}

function updateSummary() {
  const isValid = validateForm();
  const summaryText = isValid ? buildSummary() : '';

  summaryField.value = summaryText;
  copyButton.disabled = !isValid;
  whatsappButton.disabled = !isValid;

  if (!isValid) {
    summaryField.placeholder = 'Preencha os campos obrigatórios para gerar o texto.';
    if (!feedback.textContent) {
      feedback.textContent = '';
    }
    return;
  }

  summaryField.placeholder = '';
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.left = '-9999px';
  document.body.appendChild(helper);
  helper.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(helper);
  return copied;
}

function syncFixedFields() {
  fixedFields.hidden = !fixedDemand.checked;
  fixedDemand.setAttribute('aria-expanded', String(fixedDemand.checked));

  if (!fixedDemand.checked) {
    inputs.frequencia.value = '';
    inputs.disponibilidade.value = '';
    clearErrors();
  }

  updateSummary();
}

function focusFirstInvalidField() {
  const invalidField = form.querySelector('[aria-invalid="true"]');
  if (invalidField) {
    invalidField.focus();
  }
}

themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
});

fontToggle.addEventListener('click', () => {
  const current = Number.parseFloat(root.style.getPropertyValue('--font-scale')) || readFontScale();
  const next = applyFontScale(current + 0.12);
  feedback.textContent = `Fonte ajustada para ${Math.round(next * 100)}%.`;
});

fontReset.addEventListener('click', () => {
  applyFontScale(1);
  feedback.textContent = 'Fonte restaurada para o tamanho normal.';
});

fixedDemand.addEventListener('change', syncFixedFields);

form.addEventListener('input', () => {
  clearErrors();
  updateSummary();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!validateForm({ showErrors: true })) {
    feedback.textContent = 'Corrija os campos destacados antes de continuar.';
    focusFirstInvalidField();
    summaryField.value = '';
    copyButton.disabled = true;
    whatsappButton.disabled = true;
    return;
  }

  summaryField.value = buildSummary();
  copyButton.disabled = false;
  whatsappButton.disabled = false;
  feedback.textContent = 'Resumo pronto para copiar ou abrir no WhatsApp.';
  summaryField.focus();
  summaryField.select();
});

copyButton.addEventListener('click', async () => {
  if (!validateForm({ showErrors: true })) {
    feedback.textContent = 'Corrija os campos obrigatorios antes de copiar.';
    focusFirstInvalidField();
    return;
  }

  const summary = buildSummary();
  const copied = await copyText(summary);

  if (copied) {
    feedback.textContent = 'Texto copiado para a area de transferencia.';
    summaryField.value = summary;
    return;
  }

  feedback.textContent = 'Não foi possível copiar automaticamente. Selecione o texto manualmente.';
});

whatsappButton.addEventListener('click', () => {
  if (!validateForm({ showErrors: true })) {
    feedback.textContent = 'Corrija os campos obrigatorios antes de abrir o WhatsApp.';
    focusFirstInvalidField();
    return;
  }

  const summary = buildSummary();
  const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(summary)}`;
  const opened = window.open(url, '_blank', 'noopener,noreferrer');

  if (!opened) {
    window.location.href = url;
  }

  feedback.textContent = 'WhatsApp aberto com a mensagem pronta para envio.';
});

applyTheme(readThemePreference());
applyFontScale(readFontScale());
syncFixedFields();
updateSummary();
