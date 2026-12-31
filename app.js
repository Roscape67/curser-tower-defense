/* Curser Tower Defense | Value List - Beta
   Los valores del catálogo se mantienen vacíos hasta ser confirmados por la comunidad. */
const units = [];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const trade = {
  mine: [{ id: 1, name: '', value: '' }],
  theirs: [{ id: 2, name: '', value: '' }]
};
let nextId = 3;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function parseValue(raw) {
  const normalized = String(raw ?? '').trim().toLowerCase().replace(/,/g, '.').replace(/\s/g, '');
  if (!normalized) return 0;
  const match = normalized.match(/^(\d+(?:\.\d+)?|\.\d+)(k|m|b)?$/);
  if (!match) return NaN;
  const multiplier = { k: 1e3, m: 1e6, b: 1e9 }[match[2]] || 1;
  const result = Number(match[1]) * multiplier;
  return Number.isFinite(result) ? result : NaN;
}

function formatValue(value) {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value);
}

function sideTotal(side) {
  return trade[side].reduce((sum, item) => {
    const parsed = parseValue(item.value);
    return sum + (Number.isFinite(parsed) ? parsed : 0);
  }, 0);
}

function renderUnits() {
  const grid = $('#unitGrid');
  const query = $('#search').value.trim().toLowerCase();
  const activeFilter = $('.filter.active')?.dataset.filter || 'Todas';
  const filtered = units.filter(unit =>
    unit.name.toLowerCase().includes(query) &&
    (activeFilter === 'Todas' || unit.trend.toLowerCase().includes(activeFilter.toLowerCase()))
  );
  $('#unitCount').textContent = `${filtered.length} de ${units.length} unidades`;
  grid.innerHTML = filtered.map(unit => `
    <article class="unit-card">
      <div class="unit-image-placeholder" aria-hidden="true">${escapeHTML(unit.name.slice(0, 2).toUpperCase())}</div>
      <div class="unit-info">
        <h3>${escapeHTML(unit.name)}</h3>
        <p class="value">${escapeHTML(unit.value)}</p>
        <p>Demanda: ${escapeHTML(unit.demand)}</p>
        <p>Tendencia: ${escapeHTML(unit.trend)}</p>
      </div>
    </article>`).join('') ||
    '<div class="empty-state">El catálogo está en preparación. Todavía no hay unidades y valores confirmados.</div>';
}

function renderTradeSide(side) {
  const container = $(`#${side}Items`);
  container.innerHTML = trade[side].map(item => `
    <div class="trade-item" data-item-id="${item.id}">
      <label>
        <span>Unidad (opcional)</span>
        <input class="item-name" type="text" maxlength="60" autocomplete="off"
          placeholder="Nombre de unidad" value="${escapeHTML(item.name)}">
      </label>
      <label>
        <span>Valor</span>
        <input class="item-value" type="text" inputmode="decimal" maxlength="20"
          placeholder="Ej. 25k" value="${escapeHTML(item.value)}">
      </label>
      <button class="remove-item" type="button" aria-label="Quitar unidad" title="Quitar unidad">×</button>
    </div>`).join('');
  $(`#${side}Total`).textContent = `Total: ${formatValue(sideTotal(side))}`;
}

function renderTrade() {
  renderTradeSide('mine');
  renderTradeSide('theirs');
}

function updateItem(side, id, field, value) {
  const item = trade[side].find(entry => entry.id === id);
  if (item) item[field] = value;
  $(`#${side}Total`).textContent = `Total: ${formatValue(sideTotal(side))}`;
  const result = $('#result');
  result.className = 'result';
  result.textContent = 'Valores actualizados. Presioná «Comparar trade» para ver el resultado.';
}

function show(view) {
  $$('.view').forEach(section => section.classList.toggle('hidden', section.id !== view));
  $$('.tab').forEach(tab => tab.classList.toggle('active', tab.dataset.view === view));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

$('#search').addEventListener('input', renderUnits);
$$('.filter').forEach(button => button.addEventListener('click', () => {
  $$('.filter').forEach(filter => filter.classList.remove('active'));
  button.classList.add('active');
  renderUnits();
}));
$$('[data-view]').forEach(button => button.addEventListener('click', () => show(button.dataset.view)));

$$('[data-add]').forEach(button => button.addEventListener('click', () => {
  const side = button.dataset.add;
  trade[side].push({ id: nextId++, name: '', value: '' });
  renderTradeSide(side);
  const inputs = $(`#${side}Items`).querySelectorAll('.item-value');
  inputs[inputs.length - 1]?.focus();
}));

['mine', 'theirs'].forEach(side => {
  $(`#${side}Items`).addEventListener('input', event => {
    const row = event.target.closest('.trade-item');
    if (!row) return;
    const id = Number(row.dataset.itemId);
    if (event.target.classList.contains('item-name')) updateItem(side, id, 'name', event.target.value);
    if (event.target.classList.contains('item-value')) updateItem(side, id, 'value', event.target.value);
  });

  $(`#${side}Items`).addEventListener('click', event => {
    const remove = event.target.closest('.remove-item');
    if (!remove) return;
    const row = remove.closest('.trade-item');
    trade[side] = trade[side].filter(item => item.id !== Number(row.dataset.itemId));
    renderTradeSide(side);
  });
});

$('#compare').addEventListener('click', () => {
  const result = $('#result');
  const values = [...trade.mine, ...trade.theirs].map(item => parseValue(item.value));
  if (values.some(Number.isNaN)) {
    result.className = 'result';
    result.textContent = 'Hay un valor inválido. Usá números o abreviaturas como 25k, 1.5m o 2b.';
    return;
  }

  const mine = sideTotal('mine');
  const theirs = sideTotal('theirs');
  if (mine <= 0 || theirs <= 0) {
    result.className = 'result';
    result.textContent = 'Ingresá valores mayores que cero en ambos lados.';
    return;
  }

  const difference = theirs - mine;
  const percentage = Math.abs(difference) / Math.max(mine, theirs);
  const fair = percentage <= 0.05;
  const verdict = fair ? 'F (FAIR)' : difference > 0 ? 'W (WIN)' : 'L (LOSE)';
  const explanation = fair
    ? 'Los valores son muy parecidos (diferencia de hasta 5%).'
    : difference > 0
      ? 'Recibís más valor según los números ingresados.'
      : 'Recibís menos valor según los números ingresados.';

  result.className = `result ${fair ? 'fair' : difference > 0 ? 'win' : 'lose'}`;
  result.innerHTML = `
    <strong>${verdict}</strong>
    <span>${explanation}</span>
    <small>Mío: ${formatValue(mine)} · Suyo: ${formatValue(theirs)} · Diferencia: ${formatValue(Math.abs(difference))}</small>`;
});

$$('[data-view]').forEach(button => {
  if (button.classList.contains('hero-calc')) button.addEventListener('click', () => show('calc'));
});

renderUnits();
renderTrade();
