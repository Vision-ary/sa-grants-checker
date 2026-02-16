(() => {
  const container = document.getElementById('resultsContainer');
  if (!container) return;

  // Read query params
  const params = new URLSearchParams(window.location.search);

  const input = {
    age_group: params.get('age_group') || '',
    employed: params.get('employed') || '',
    income_band: params.get('income_band') || '',
    children_count: parseInt(params.get('children_count') || '0', 10),
    disabled_confirmed: (params.get('disabled_confirmed') || 'false') === 'true',
    status: params.get('status') || '',
  };

  const results = evaluateGrants(input);

  // Render cards
  container.innerHTML = '';
  results.forEach((g) => {
    const card = document.createElement('div');
    card.className = 'card shadow-sm';
    card.innerHTML = `
      <div class="card-body p-4">
        <div class="d-flex align-items-start justify-content-between gap-3">
          <div>
            <h2 class="h5 mb-1">${escapeHtml(g.title)}</h2>
            <div class="text-muted">${escapeHtml(g.why)}</div>
          </div>
          <span class="badge text-bg-light border">${escapeHtml(g.code)}</span>
        </div>

        <hr class="my-3" />

        <div class="row g-3">
          <div class="col-md-7">
            <div class="fw-semibold mb-2">What you’ll likely need</div>
            <ul class="mb-0">
              ${(g.checklist || []).map(li => `<li>${escapeHtml(li)}</li>`).join('')}
            </ul>
          </div>
          <div class="col-md-5">
            <div class="fw-semibold mb-2">Where to confirm/apply</div>
            <ul class="mb-0">
              ${(g.applyLinks || []).map(a => `<li><a href="${escapeAttr(a.href)}" target="_blank" rel="noopener">${escapeHtml(a.label)}</a></li>`).join('')}
            </ul>
            <div class="small text-muted mt-2">Always use official channels for final confirmation.</div>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  // Helpers
  function escapeHtml(str) {
    return String(str || '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }
  function escapeAttr(str) {
    // minimal escape for href
    return String(str || '').replaceAll('"', '%22').replaceAll("'", '%27');
  }
})();
