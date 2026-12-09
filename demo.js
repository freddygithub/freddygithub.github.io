const deliver = document.querySelector('#deliver');
const reset = document.querySelector('#reset');
const log = document.querySelector('#log');
const counts = document.querySelector('#counts');
const processed = new Set();
let deliveries = 0;

function renderCounts() {
  counts.textContent = `${deliveries} deliveries · ${processed.size} ${processed.size === 1 ? 'update' : 'updates'}`;
}

deliver.addEventListener('click', () => {
  if (!deliveries) log.replaceChildren();
  const eventId = 'evt_payment_001';
  const entries = Array.from({ length: 2 }, () => {
    deliveries += 1;
    const entry = document.createElement('li');
    const duplicate = processed.has(eventId);
    if (!duplicate) {
      processed.add(eventId);
      entry.className = 'done';
    }
    entry.textContent = `#${deliveries} · ${eventId} · ${duplicate ? 'Duplicate skipped' : 'Payment marked paid'}`;
    return entry;
  });
  log.append(...entries);
  log.scrollTop = log.scrollHeight;
  renderCounts();
  reset.disabled = false;
});

reset.addEventListener('click', () => {
  processed.clear();
  deliveries = 0;
  const entry = document.createElement('li');
  entry.textContent = 'Waiting for an event.';
  log.replaceChildren(entry);
  renderCounts();
  deliver.focus();
  reset.disabled = true;
});
