// Lead form: validate, build the message, open WhatsApp. No backend needed.
(() => {
  const WHATSAPP = 'https://wa.me/919243094019';
  const form = document.getElementById('lead');
  const status = document.getElementById('status');
  const fields = [...form.querySelectorAll('input, select, textarea')];

  function problem(el) {
    const v = el.value.trim();
    if (el.type === 'checkbox') return el.checked ? '' : 'Tick this box so we can contact you.';
    if (el.required && !v) return el.tagName === 'SELECT' ? 'Choose an option.' : 'Fill in this field.';
    if (el.id === 'whatsapp') {
      const digits = v.replace(/\D/g, '');
      if (!/^\+?[\d\s()-]+$/.test(v) || digits.length < 10 || digits.length > 15) return 'Enter a valid number with at least 10 digits.';
    }
    if (el.id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email, like name@example.com.';
    if (el.id === 'website' && v && !/^(https?:\/\/)?[^\s/]+\.[^\s/]{2,}(\/\S*)?$/i.test(v)) return 'Enter a website like yourbusiness.com, or leave it empty.';
    return '';
  }

  function check(el) {
    const msg = problem(el);
    el.setAttribute('aria-invalid', String(Boolean(msg)));
    document.getElementById(el.id + '-err').textContent = msg;
    return !msg;
  }

  fields.forEach(el => {
    const recheck = () => { status.hidden = true; if (el.getAttribute('aria-invalid') === 'true') check(el); };
    el.addEventListener('input', recheck);
    el.addEventListener('change', recheck);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = fields.filter(el => !check(el));
    if (bad.length) { status.hidden = true; bad[0].focus(); return; }
    const val = id => document.getElementById(id).value.trim();
    const message = [
      '*NEW WEBSITE ENQUIRY – FIFTYFOURSOLUTIONS*', '',
      'Name: ' + val('name'),
      'Business Name: ' + val('business'),
      'WhatsApp: ' + val('whatsapp'),
      'Email: ' + val('email'),
      'Website: ' + (val('website') || 'Not provided'),
      'Business Type: ' + val('industry'),
      'Interested Service: ' + val('service'),
      'Budget: ' + val('budget'),
      'Project Details: ' + val('details'),
      'Consent: Yes'
    ].join('\n');
    const url = WHATSAPP + '?text=' + encodeURIComponent(message);
    const link = document.getElementById('fallback');
    link.href = url;
    status.hidden = false;
    // Clicking a real link opens a new tab and is the most widely supported route
    const a = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener noreferrer' });
    document.body.append(a); a.click(); a.remove();
  });
})();
