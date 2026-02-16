// index page behavior: validate + navigate to results with query params
(() => {
  const form = document.getElementById('eligibilityForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Bootstrap validation
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const data = new FormData(form);

    // Normalize into query params
    const params = new URLSearchParams();
    params.set('age_group', String(data.get('age_group') || ''));
    params.set('employed', String(data.get('employed') || ''));
    params.set('income_band', String(data.get('income_band') || ''));
    params.set('children_count', String(data.get('children_count') || '0'));
    params.set('disabled_confirmed', String(data.get('disabled_confirmed') || 'false'));
    params.set('status', String(data.get('status') || ''));

    // Navigate
    window.location.href = `results.html?${params.toString()}`;
  });
})();
