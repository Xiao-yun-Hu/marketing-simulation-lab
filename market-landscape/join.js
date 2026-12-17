// Email forms: the same waitlist endpoint as before; data-source says which page and position.
document.querySelectorAll('form.join').forEach(function (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var b = f.querySelector('button'), m = f.nextElementSibling;
    b.disabled = true; m.textContent = '';
    fetch('https://research.mktsimlab.com/api/waitlist', {method: 'POST', headers: {'Content-Type': 'text/plain'},
      body: JSON.stringify({email: f.email.value, company_site: f.company_site.value, source: f.dataset.source})})
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error); }); })
      .then(function () { f.style.display = 'none'; m.textContent = f.dataset.done || 'You are on the list. We will email you.'; })
      .catch(function (x) { b.disabled = false; m.textContent = x.message && x.message.indexOf('fetch') < 0 ? x.message : 'Something went wrong. Please try again.'; });
  });
});
